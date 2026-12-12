import json, math, random, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
F=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'fonts','')
W,H=1600,900
NAVY=(6,14,30); WHITE=(242,246,255); MUTED=(176,194,226); CYAN=(102,224,255); AMBER=(255,190,92)
f=lambda n,s: ImageFont.truetype(F+n+'.ttf',s); B=lambda s:f('nunito-latin-800-normal',s)
pkg=json.load(open(sys.argv[1])); out=sys.argv[2]
def base(seed,tint):
    random.seed(seed)
    im=Image.new('RGB',(W,H),NAVY); d=ImageDraw.Draw(im)
    for y in range(H):
        t=y/H; d.line([(0,y),(W,y)],fill=tuple(int(NAVY[i]*(1-t)+tint[i]*t*0.35) for i in range(3)))
    for _ in range(900):
        x,y=random.random()*W,random.random()*H; r=random.choice([0.6,0.8,1,1,1.4,2]); a=random.randint(90,255)
        d.ellipse((x-r,y-r,x+r,y+r),fill=(a,a,min(255,a+15)))
    return im
def glow(im,draw_fn,blur=18):
    L=Image.new('RGBA',(W,H),(0,0,0,0)); draw_fn(ImageDraw.Draw(L))
    g=L.filter(ImageFilter.GaussianBlur(blur)); im=im.convert('RGBA'); im.alpha_composite(g); im.alpha_composite(L); return im
def m_helio(im):
    def fn(d):
        cx,cy=1180,430
        for k,(rx,ry,a) in enumerate([(330,250,200),(390,300,140),(460,350,90)]):
            pts=[]
            for i in range(361):
                t=math.radians(i); wob=1+0.045*math.sin(9*t)+0.02*math.sin(17*t)
                x=cx+rx*wob*math.cos(t)*(1.35 if math.cos(t)>0 else 1); y=cy+ry*wob*math.sin(t)
                pts.append((x,y))
            d.line(pts,fill=(*CYAN,a),width=4-k)
        d.ellipse((cx-34,cy-34,cx+34,cy+34),fill=(255,214,120,255))
        d.line([(cx+380,cy-200),(cx+520,cy-80),(cx+560,cy+40)],fill=(255,190,92,170),width=3)
    return glow(im,fn)
def m_meteor(im):
    def fn(d):
        random.seed(3)
        rx,ry=1250,170
        for _ in range(14):
            L=random.randint(160,380); ang=math.radians(random.uniform(205,240))
            sx=rx+random.uniform(-260,120); sy=ry+random.uniform(-40,320)
            ex,ey=sx+L*math.cos(ang),sy-L*math.sin(ang)*-1
            for s in range(20):
                t0,t1=s/20,(s+1)/20
                d.line([(sx+(ex-sx)*t0,sy+(ey-sy)*t0),(sx+(ex-sx)*t1,sy+(ey-sy)*t1)],fill=(255,240,210,int(255*(1-t0))),width=3)
        d.ellipse((rx-10,ry-10,rx+10,ry+10),fill=(255,220,160,255))
    return glow(im,fn,14)
def m_mars(im):
    def fn(d):
        cx,cy,r=1230,440,300
        for i in range(r,0,-2):
            t=i/r; c=(int(200-60*t),int(80-30*t),int(45-15*t),255)
            d.ellipse((cx-i-int((1-t)*60),cy-i-int((1-t)*60),cx+i-int((1-t)*60),cy+i-int((1-t)*60)),fill=c)
        d.arc((cx-r-6,cy-r-6,cx+r+6,cy+r+6),200,330,fill=(255,170,120,160),width=6)
    return glow(im,fn,22)
MOT={1:(m_helio,CYAN),3:(m_meteor,AMBER),5:(m_mars,(220,90,50))}
def wrap(d,t,font,mw):
    ws=t.split(); ls=[]; cur=''
    for w in ws:
        tt=(cur+' '+w).strip()
        if d.textlength(tt,font=font)<=mw: cur=tt
        else: ls.append(cur); cur=w
    ls.append(cur); return ls
for p in pkg['posts']:
    n=p['n']
    if n not in MOT: continue
    fn,tint=MOT[n]; im=fn(base(n,tint)).convert('RGBA')
    sh=Image.new('RGBA',(W,H),(0,0,0,0)); g=ImageDraw.Draw(sh)
    for x in range(1000): g.line([(x,0),(x,H)],fill=(6,14,30,int(210*max(0,1-x/1000)**1.2)))
    im.alpha_composite(sh); d=ImageDraw.Draw(im)
    acc=AMBER if p['reel']['tag']=='IMAGINE' else CYAN
    x=90
    for ch in 'IMAGINE': d.text((x,80),ch,font=B(44),fill=WHITE); x+=d.textlength(ch,font=B(44))+6
    tag='['+p['reel']['tag']+']'; tw=d.textlength(tag,font=B(32))
    d.rounded_rectangle((x+28,78,x+28+tw+40,78+56),28,fill=acc); d.text((x+48,85),tag,font=B(32),fill=NAVY)
    size=96
    while True:
        ls=wrap(d,p['hook'],B(size),900)
        if len(ls)<=4 or size<60: break
        size-=6
    lh=int(size*1.14); y=(H-len(ls)*lh)//2+30
    for l in ls: d.text((93,y+4),l,font=B(size),fill=(0,0,0)); d.text((90,y),l,font=B(size),fill=WHITE); y+=lh
    d.text((90,H-110),p['domain'].upper()+'  ·  enterimagine.com',font=B(30),fill=MUTED)
    im.convert('RGB').save(f"{out}/{pkg['date']}_post{n}_x.jpg",quality=92)
    print('ok',n)
