// Collective Minds idea wall: validation and request handlers (storage injected for testing).
// Data kept per idea: the idea text, 1-3 themes, an optional display name, the consent time,
// timestamps and a hash of the removal code. No email, no account, no IP address.
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { odataString } from './table.js';
import { MINDS, REPLY_MAX } from './agent.js';
import { deleteCommentsOfIdea } from './comments.js';

export const THEMES = Object.freeze(['ai-data', 'quantum-computing', 'energy', 'smart-mobility', 'smart-cities', 'biotech', 'robotics', 'space', 'innovation']);
export const LIMITS = Object.freeze({ textMin: 15, textMax: 300, nameMax: 40, perDay: 5, minSeconds: 3, pendingDays: 90, maxBody: 4096, draftsPerDay: 50, alertMinutes: 60 });
const IDEAS = 'ideas', RATE = 'ratelimit', PK = 'idea';

const sha256 = s => createHash('sha256').update(s).digest('hex');
const clean = s => String(s ?? '').normalize('NFC').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f]/g, ' ').replace(/\s+/g, ' ').trim();
const LINKISH = /(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|io|be|nl|ru|xyz|info|biz|co)\b|@[a-z0-9-]+\.[a-z]{2,})/i;
const id = () => Date.now().toString(36) + randomBytes(5).toString('hex');
const removalCode = () => { const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', b = randomBytes(10); return [...b].map(x => a[x % a.length]).join('').replace(/(.{5})(.{5})/, '$1-$2'); };
const json = (status, body, headers = {}) => ({ status, jsonBody: body, headers: { 'Cache-Control': 'no-store', ...headers } });
const err = (status, message) => json(status, { error: message });

export function validateSubmission(input, now = Date.now()) {
  if (!input || typeof input !== 'object') return { error: 'Please send the form again.' };
  if (clean(input.website)) return { error: 'Please send the form again.', spam: true };
  const started = Number(input.started);
  if (!Number.isFinite(started) || now - started < LIMITS.minSeconds * 1000) return { error: 'Please take a moment before sending.', spam: true };
  const text = clean(input.text), name = clean(input.name);
  if (text.length < LIMITS.textMin) return { error: `Please write at least ${LIMITS.textMin} characters.` };
  if (text.length > LIMITS.textMax) return { error: `Please keep your idea under ${LIMITS.textMax} characters.` };
  if (LINKISH.test(text) || LINKISH.test(name)) return { error: 'Please leave out links and email addresses.' };
  if (name.length > LIMITS.nameMax) return { error: `Please keep the name under ${LIMITS.nameMax} characters.` };
  if (name && !/^[\p{L}\p{M}0-9 ._'’-]+$/u.test(name)) return { error: 'Display name: use only letters, numbers, spaces and the signs . - _ \' (for example Sam_K or Nova-23).' };
  const themes = Array.isArray(input.themes) ? [...new Set(input.themes.map(String))] : [];
  if (!themes.length || themes.length > 3 || themes.some(t => !THEMES.includes(t))) return { error: 'Please choose one to three themes.' };
  if (input.consent !== true) return { error: 'Please confirm that your idea and display name may be shown publicly.' };
  return { value: { text, name, themes } };
}

const themesOf = e => String(e.themes || '').split(',').filter(Boolean);
const publicIdea = e => ({ id: e.RowKey, text: e.text, name: e.name || '', themes: themesOf(e), approvedAt: e.approvedAt,
  ...(e.replyText && MINDS[e.replyMind] ? { reply: { mind: e.replyMind, text: e.replyText } } : {}),
  ...(e.memberId ? { memberId: e.memberId } : {}), ...(Number(e.sparkCount) > 0 ? { sparks: Number(e.sparkCount) } : {}) });
const moderatorView = e => ({ ...publicIdea(e), status: e.status, createdAt: e.createdAt,
  ...(e.draftedAt ? { draft: { recommendation: e.draftRecommendation, reason: e.draftReason, mind: e.draftMind, reply: e.draftReply || '', at: e.draftedAt } } : {}) });

// A moderator-written or edited reply: plain text, no links, signed by the Founding Minds through one of their five lenses.
export function validateReply(input) {
  if (input == null || input === '') return { value: null };
  const mind = String(input.mind || ''), text = clean(input.text);
  if (!text) return { value: null };
  if (!MINDS[mind]) return { error: 'Choose the lens the Founding Minds reply from.' };
  if (text.length > REPLY_MAX) return { error: `Please keep the reply under ${REPLY_MAX} characters.` };
  if (LINKISH.test(text)) return { error: 'Please leave links out of the reply.' };
  return { value: { mind, text } };
}
const withReply = (row, reply, at = new Date().toISOString()) => {
  const next = { ...row };
  if (reply) Object.assign(next, { replyMind: reply.mind, replyText: reply.text, replyAt: at });
  else { delete next.replyMind; delete next.replyText; delete next.replyAt; }
  return next;
};

export function isModerator(request) {
  try {
    const raw = request.headers.get('x-ms-client-principal');
    if (!raw) return false;
    const p = JSON.parse(Buffer.from(raw, 'base64').toString('utf8'));
    return Array.isArray(p.userRoles) && p.userRoles.includes('moderator');
  } catch { return false; }
}

async function readJson(request) {
  const text = await request.text();
  if (text.length > LIMITS.maxBody) return null;
  try { return JSON.parse(text); } catch { return null; }
}

export function createHandlers(store, { secret, now = () => Date.now(), drafter = null, notifier = null, memberOf = null, onReply = null }) {
  if (!secret) throw new Error('Missing rate-limit secret.');
  const clientKey = request => {
    const ip = (request.headers.get('x-azure-clientip') || request.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim().replace(/:\d+$/, '');
    const day = new Date(now()).toISOString().slice(0, 10).replace(/-/g, '');
    return { day, key: createHmac('sha256', secret).update(day + '|' + ip).digest('hex').slice(0, 32) };
  };

  const pendingCount = async () => (await store.query(IDEAS, `PartitionKey eq ${odataString(PK)} and status eq 'pending'`, 1000)).filter(r => r.status === 'pending').length;
  // At most one push alert per hour; the alert carries only the number of waiting ideas.
  async function alertModerator(day) {
    const last = await store.get(RATE, day, 'alert-last');
    if (last && now() - Number(last.at) < LIMITS.alertMinutes * 60000) return;
    await store.upsert(RATE, { PartitionKey: day, RowKey: 'alert-last', at: now() });
    await notifier(await pendingCount());
  }
  const today = () => new Date(now()).toISOString().slice(0, 10).replace(/-/g, '');

  return {
    async submit(request) {
      const body = await readJson(request);
      const checked = validateSubmission(body, now());
      if (checked.spam) return json(202, { ok: true, pending: true });
      if (checked.error) return err(400, checked.error);
      const { day, key } = clientKey(request);
      const used = await store.get(RATE, day, key);
      if (used && Number(used.count) >= LIMITS.perDay) return err(429, 'Thanks for your enthusiasm. Please share more ideas tomorrow.');
      await store.upsert(RATE, { PartitionKey: day, RowKey: key, count: (used ? Number(used.count) : 0) + 1 });
      // Rate-limit keys are pseudonymous and only needed for the current day: delete older days.
      for (const old of await store.query(RATE, `PartitionKey lt ${odataString(day)}`, 100)) await store.remove(RATE, old.PartitionKey, old.RowKey);
      const code = removalCode(), rowId = id(), ts = new Date(now()).toISOString();
      // Signed-in members share under their card's name, and the idea is linked to their card.
      const member = memberOf ? await memberOf(request).catch(() => null) : null;
      await store.insert(IDEAS, { PartitionKey: PK, RowKey: rowId, status: 'pending', text: checked.value.text, name: member ? member.displayName : checked.value.name,
        themes: checked.value.themes.join(','), consentAt: ts, createdAt: ts, codeHash: sha256(code), ...(member ? { memberId: member.RowKey } : {}) });
      if (notifier) await alertModerator(day).catch(() => {});
      return json(201, { ok: true, id: rowId, removalCode: code });
    },

    async listPublic() {
      const rows = await store.query(IDEAS, `PartitionKey eq ${odataString(PK)} and status eq 'approved'`, 300);
      rows.sort((a, b) => String(b.approvedAt).localeCompare(String(a.approvedAt)));
      return json(200, { ideas: rows.map(publicIdea) }, { 'Cache-Control': 'public, max-age=60' });
    },

    async withdraw(request) {
      const body = await readJson(request);
      const rowId = String(body?.id || ''), code = String(body?.code || '').toUpperCase().trim();
      if (!/^[a-z0-9]{8,40}$/.test(rowId) || !/^[A-Z0-9]{5}-[A-Z0-9]{5}$/.test(code)) return err(400, 'Please check the idea number and removal code.');
      const row = await store.get(IDEAS, PK, rowId);
      const a = Buffer.from(sha256(code)), b = Buffer.from(String(row?.codeHash || '').padEnd(64, '0').slice(0, 64));
      if (!row || !timingSafeEqual(a, b)) return err(404, 'We could not find an idea with that number and removal code.');
      await store.remove(IDEAS, PK, rowId);
      await deleteCommentsOfIdea(store, rowId);
      return json(200, { ok: true });
    },

    async listForModeration(request) {
      if (!isModerator(request)) return err(403, 'Moderator access required.');
      const rows = await store.query(IDEAS, `PartitionKey eq ${odataString(PK)}`, 1000);
      const cutoff = now() - LIMITS.pendingDays * 864e5, kept = [];
      for (const r of rows) {
        if (r.status === 'pending' && Date.parse(r.createdAt) < cutoff) await store.remove(IDEAS, PK, r.RowKey);
        else kept.push(r);
      }
      kept.sort((a, b) => (a.status === b.status ? String(b.createdAt).localeCompare(String(a.createdAt)) : a.status === 'pending' ? -1 : 1));
      const used = drafter ? Number((await store.get(RATE, today(), 'agent-drafts'))?.count || 0) : 0;
      return json(200, { ideas: kept.map(moderatorView), agent: { enabled: !!drafter, draftsLeft: drafter ? Math.max(0, LIMITS.draftsPerDay - used) : 0 } });
    },

    async draft(request) {
      if (!isModerator(request)) return err(403, 'Moderator access required.');
      if (!drafter) return err(409, 'The review agent is not switched on.');
      const body = await readJson(request);
      const rowId = String(body?.id || '');
      if (!/^[a-z0-9]{8,40}$/.test(rowId)) return err(400, 'Unknown idea.');
      const row = await store.get(IDEAS, PK, rowId);
      if (!row) return err(404, 'This idea no longer exists.');
      const day = today(), used = await store.get(RATE, day, 'agent-drafts'), count = Number(used?.count || 0);
      if (count >= LIMITS.draftsPerDay) return err(429, `Daily limit of ${LIMITS.draftsPerDay} drafts reached. Drafting resumes tomorrow.`);
      await store.upsert(RATE, { PartitionKey: day, RowKey: 'agent-drafts', count: count + 1 });
      const d = await drafter({ text: row.text, name: row.name || '', themes: themesOf(row) });
      await store.upsert(IDEAS, { ...row, draftRecommendation: d.recommendation, draftReason: d.reason, draftMind: d.mind, draftReply: d.reply, draftedAt: new Date(now()).toISOString() });
      return json(200, { draft: { ...d, at: new Date(now()).toISOString() }, draftsLeft: LIMITS.draftsPerDay - count - 1 });
    },

    async decide(request) {
      if (!isModerator(request)) return err(403, 'Moderator access required.');
      const body = await readJson(request);
      const rowId = String(body?.id || ''), action = String(body?.action || '');
      if (!/^[a-z0-9]{8,40}$/.test(rowId) || !['approve', 'reject', 'remove', 'reply'].includes(action)) return err(400, 'Unknown idea or action.');
      const reply = validateReply(body?.reply);
      if (reply.error) return err(400, reply.error);
      const row = await store.get(IDEAS, PK, rowId);
      if (!row) return err(404, 'This idea no longer exists.');
      // A new or changed reply on a member's idea triggers a reply notice by email (if the member wants one).
      const notify = async next => {
        if (onReply && next.memberId && next.replyText && next.replyText !== row.replyText)
          await onReply(next, request.headers.get('origin') || '').catch(() => {});
      };
      if (action === 'approve') {
        const next = withReply({ ...row, status: 'approved', approvedAt: new Date(now()).toISOString() }, reply.value, new Date(now()).toISOString());
        await store.upsert(IDEAS, next); await notify(next);
      } else if (action === 'reply') {
        if (row.status !== 'approved') return err(409, 'Approve the idea first.');
        const next = withReply(row, reply.value, new Date(now()).toISOString());
        await store.upsert(IDEAS, next); await notify(next);
      } else {
        await store.remove(IDEAS, PK, rowId); // rejected and removed ideas are deleted, not archived
        await deleteCommentsOfIdea(store, rowId); // with their comments
      }
      return json(200, { ok: true });
    }
  };
}
