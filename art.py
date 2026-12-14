# Generates the original placeholder illustrations. Replace with real school photos.
N,N2,B,W,G,S,L="#102A43","#1B3A5C","#2563EB","#FAFAF7","#D6AD60","#DCE6F5","#9DB7E8"
def r(x,y,w,h,f,rx=0,extra=""): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{f}" {extra}/>'
def c(x,y,rad,f): return f'<circle cx="{x}" cy="{y}" r="{rad}" fill="{f}"/>'
def p(d,f,extra=""): return f'<path d="{d}" fill="{f}" {extra}/>'
def arch(x,y,w,h,f): a=w/2; return p(f"M{x} {y+h}V{y+a}a{a} {a} 0 0 1 {w} 0V{y+h}Z",f)
def person(x,y,s,shirt,skin="#C98F66"):
    return (f'<g transform="translate({x} {y}) scale({s})">'+r(-13,58,10,40,N)+r(3,58,10,40,N)+
      p("M-22 62V30a22 22 0 0 1 44 0V62Z",shirt)+c(0,-6,17,skin)+p("M-18 -8a18 18 0 0 1 36 -2c-10 2-24-2-28-8-1 5-4 9-8 10Z",N)+r(-27,22,12,32,B,6)+'</g>')
def tree(x,y,s): return f'<g transform="translate({x} {y}) scale({s})">'+r(-5,0,10,70,"#6B5236")+c(0,-18,44,"#2F6B5A")+c(-24,8,28,"#3C7F69")+c(24,6,30,"#285C4D")+'</g>'
def save(name,w,h,body):
    open(f"public/images/{name}.svg","w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{body}</svg>')

# campus (hero)
def campus():
    o='<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FB1EA"/><stop offset=".62" stop-color="#E9EEF7"/><stop offset="1" stop-color="#F6E6C6"/></linearGradient></defs>'
    o+=r(0,0,900,1100,"url(#s)")+c(690,230,78,G)
    for x,y,s in [(120,180,1),(520,120,.7),(300,300,.55)]:
        o+=f'<g transform="translate({x} {y}) scale({s})" opacity=".8">'+r(0,30,190,34,W,17)+c(60,34,34,W)+c(112,26,44,W)+'</g>'
    o+=p("M0 700Q230 620 470 690T900 660V1100H0Z","#B9C9E4")
    # wings
    for x in (40,610):
        o+=r(x,520,250,300,"#EFE6D4")+r(x-10,500,270,26,N)
        for i in range(3):
            for j in range(2): o+=arch(x+28+i*74,560+j*120,46,82,N2)+r(x+28+i*74,612+j*120,46,4,L)
    # centre block
    o+=r(270,400,360,420,W)+p("M250 408L450 270L650 408Z",N)+p("M290 396L450 286L610 396Z","#EFE6D4")+c(450,358,30,W)+c(450,358,24,N)+p("M450 342v17l12 8","none",f'stroke="{G}" stroke-width="4"')
    o+=r(446,190,6,90,N)+p("M452 194h66l-14 20 14 20h-66Z",G)
    for i in range(4): o+=arch(298+i*80,440,62,120,B)+r(298+i*80,500,62,4,W)+r(327+i*80,472,4,88,W)
    o+=r(284,580,332,44,N)+f'<text x="450" y="609" fill="{W}" font-family="Georgia,serif" font-size="23" text-anchor="middle">A.R. PUBLIC SCHOOL</text>'
    o+=arch(390,650,120,170,N)+arch(402,664,96,156,G)+r(448,690,4,130,N)
    for x in (300,540): o+=arch(x,660,60,130,B)
    for i in range(3): o+=r(360-i*26,820+i*18,180+i*52,18,"#D9CFB9" if i%2 else "#E8DFCB")
    o+=p("M0 850Q450 800 900 850V1100H0Z","#3C7F69")+p("M400 868h100l150 232H250Z","#E8DFCB")
    o+=tree(70,780,1.3)+tree(840,775,1.45)+tree(215,815,.8)+tree(690,815,.85)
    o+=person(350,945,1.25,W)+person(520,975,1.4,G,"#A9714C")+person(578,962,1.15,W,"#D9A47C")
    save("campus",900,1100,o)
campus()

# classroom (about)
o=r(0,0,800,900,"#E8DFCB")+r(70,90,660,330,N)+r(70,420,660,14,G)
o+=p("M130 190h220M130 235h160M130 280h190","none",f'stroke="{L}" stroke-width="8" stroke-linecap="round"')+c(560,240,90,"none")+f'<circle cx="560" cy="240" r="88" fill="none" stroke="{W}" stroke-width="6"/>'+p("M560 240V152A88 88 0 0 1 640 278Z",G)
o+=person(420,330,2.1,B)
o+=r(0,640,800,260,"#C9B68F")
for x,s,k in [(150,B,"#A9714C"),(400,W,"#C98F66"),(650,G,"#D9A47C")]:
    o+=person(x,640,1.8,s,k)+r(x-105,740,210,24,N)+r(x-85,764,14,136,N2)+r(x+71,764,14,136,N2)+r(x-40,722,80,18,W,3)
save("classroom",800,900,o)

# study (about inset)
o=r(0,0,500,400,N)+c(400,90,120,N2)+p("M60 280Q155 225 250 285Q345 225 440 280V110Q345 60 250 120Q155 60 60 110Z",W)+r(246,118,8,168,G)
for i in range(4): o+=p(f"M95 {140+i*30}q60 -22 120 4M285 {144+i*30}q60 -26 120 -4","none",f'stroke="{L}" stroke-width="7" stroke-linecap="round"')
o+=r(60,310,380,16,B)
save("study",500,400,o)

def scene(name,bg,body,w=800,h=1000):
    if h==1000: body=f'<g transform="translate(96 0) scale(.76)">{body}</g>'
    save(name,w,h,r(0,0,w,h,bg)+body)

# stages: subject in the upper two-thirds, text sits below
o=arch(130,90,540,760,"#F3E3BD")
o+=r(230,480,130,130,B)+r(370,480,130,130,G)+r(300,350,130,130,N)+p("M510 610l65-130 65 130Z","#2F6B5A")+c(575,420,48,"#C9684F")
for x,y,t in [(295,575,"A"),(435,575,"B"),(365,445,"C")]: o+=f'<text x="{x}" y="{y}" fill="{W}" font-family="Georgia,serif" font-size="86" text-anchor="middle">{t}</text>'
scene("primary","#8FB1EA",o)
o=arch(130,90,540,760,S)+c(400,390,170,B)+p("M300 290q60-30 100 10t-20 90-90 0ZM440 420q70-20 90 30t-60 80-60-40Z","#3C7F69")
o+=f'<ellipse cx="400" cy="390" rx="215" ry="70" fill="none" stroke="{G}" stroke-width="10" transform="rotate(-20 400 390)"/>'+r(393,560,14,70,N)+r(320,625,160,18,N)+p("M140 700l150-150 0 150Z",G)
scene("middle","#1B3A5C",o)
o=arch(130,90,540,760,N2)+p("M350 230h100v130l100 210q18 50-36 52H286q-54-2-36-52l100-210Z",S)+p("M300 490h200l40 85q10 30-22 32H282q-32-2-22-32Z",G)+r(335,218,130,22,W,8)
for x,y,rr in [(380,455,18),(430,410,12),(395,350,9),(405,180,16),(440,130,10)]: o+=c(x,y,rr,W)
o+=r(565,330,54,250,W,27)+r(565,460,54,120,B,27)+r(180,620,440,18,L)
scene("secondary","#2F6B5A",o)
o=arch(130,90,540,760,"#F3E3BD")
for i,(col,off) in enumerate([(B,0),("#C9684F",30),("#2F6B5A",-10),(N2,20)]): o+=r(200+off,560-i*62,390,56,col,6)+r(230+off,574-i*62,6,28,G)+r(246+off,574-i*62,6,28,G)
o+=p("M180 290l220-95 220 95-220 95Z",N)+p("M290 340v55q110 60 220 0v-55l-110 48Z",N2)+p("M590 303v110","none",f'stroke="{G}" stroke-width="9"')+r(575,400,30,60,G,8)
scene("senior","#C9B68F",o)

# facilities (900x700)
def fac(n,bg,b): scene(n,bg,b,900,840)
def wide(n,bg,b,ground,scale=.66): save(n,1600,520,r(0,0,1600,520,bg)+ground+f'<g transform="translate({1150-450*scale} 30) scale({scale})">{b}</g>')
o=r(150,80,600,330,N,14)+r(175,105,550,280,S)+p("M230 330l110-90 90 40 130-130 100 60","none",f'stroke="{B}" stroke-width="14"')
for x in (230,450,670): o+=person(x,500,1.3,W if x==450 else G)+r(x-90,570,180,20,N)
fac("smart","#8FB1EA",o)
o=r(0,520,900,180,"#C9B68F")
for x in (80,350,620): o+=r(x,240,200,140,N,10)+r(x+12,252,176,110,B)+r(x+28,272,90,10,W)+r(x+28,296,140,10,L)+r(x+28,320,110,10,G)+r(x+88,380,24,60,N2)+r(x-20,440,240,22,N)+r(x+40,418,120,16,W,4)+r(x+5,462,16,120,N2)+r(x+179,462,16,120,N2)
fac("computer",S,o)
o=r(0,540,900,160,N2)+r(80,520,740,24,W)
o+=p("M200 220h70v110l80 160q10 30-24 30H144q-34 0-24-30l80-160Z",S)+p("M165 420h140l40 80q5 20-20 20H145q-25 0-20-20Z",G)+r(420,250,70,270,S,35)+r(420,380,70,140,"#3C7F69",35)+c(660,420,100,S)+p("M562 440a100 100 0 0 0 196 0Z","#C9684F")+r(630,240,60,100,S)
fac("science","#1B3A5C",o)
o=""
import random; random.seed(4)
for row in range(3):
    base=230+row*200; x=60
    while x<820:
        w=random.randint(26,52); h=random.randint(100,160)
        o+=r(x,base-h,w,h,random.choice([B,G,S,"#C9684F","#3C7F69",L]))+r(x,base-h+18,w,8,W); x+=w+5
    o+=r(40,base,820,18,"#8A6B45")
fac("library",N,o)
o=r(0,400,900,300,"#3C7F69")+f'<ellipse cx="450" cy="540" rx="330" ry="100" fill="none" stroke="{W}" stroke-width="6"/>'+r(446,440,8,200,W)
o+=person(250,430,1.7,B)+person(650,450,1.6,G,"#A9714C")+c(455,300,62,W)+p("M455 238q50 62 0 124M393 300q62-30 124 0","none",f'stroke="{N}" stroke-width="7"')+c(760,130,60,G)
fac("sports","#8FB1EA",o)
o=r(0,540,900,160,N2)+r(0,610,900,10,W,0,'opacity=".5"')+r(130,230,600,290,G,36)+r(690,330,110,190,G,24)
for i in range(5): o+=r(170+i*105,270,82,110,N,8)+r(178+i*105,278,66,94,L)
o+=r(130,430,670,16,N)+f'<text x="420" y="492" fill="{N}" font-family="Georgia,serif" font-size="38" text-anchor="middle">SCHOOL BUS</text>'
for x in (260,660): o+=c(x,540,62,N)+c(x,540,26,W)
fac("transport",S,o)
bus=o.replace(r(0,540,900,160,N2),"").replace(r(0,610,900,10,W,0,'opacity=".5"'),"")
wide("transport-wide",S,bus,r(0,425,1600,95,N2)+r(0,470,1600,8,W,0,'opacity=".5"'),.7)

# gallery
o=r(0,0,800,1000,"#F3E3BD")+r(120,120,560,380,N)+person(260,600,2.4,B)+person(540,640,2.2,W,"#A9714C")+r(60,820,680,34,N)+r(330,770,150,50,G,4)+p("M180 260h300M180 320h210","none",f'stroke="{W}" stroke-width="10"')
save("g-classroom",800,1000,o)
o=r(0,0,1000,700,"#8FB1EA")+r(0,450,1000,250,"#B4573F")
for y in (500,560,620): o+=r(0,y,1000,5,W)
o+=person(250,430,1.6,W)+person(470,455,1.8,G,"#A9714C")+person(700,425,1.5,B,"#D9A47C")+c(850,130,65,G)
save("g-sports",1000,700,o)
o=r(0,0,800,800,N)
for x in range(40,800,90): o+=p(f"M{x} 90l36 70 36-70Z",[G,B,"#C9684F","#3C7F69"][(x//90)%4])
o+=p("M0 88Q400 130 800 88","none",f'stroke="{W}" stroke-width="4"')
for x,y,col in [(200,560,"#C9684F"),(400,600,G),(600,560,"#3C7F69")]:
    o+=c(x,y-190,34,"#C98F66")+p(f"M{x} {y-150}L{x+110} {y+90}H{x-110}Z",col)+p(f"M{x-20} {y-130}l-80-70M{x+20} {y-130}l80-70","none",'stroke="#C98F66" stroke-width="18" stroke-linecap="round"')
o+=r(0,650,800,150,N2)
save("g-culture",800,800,o)
o=r(0,0,1000,700,N2)+p("M0 0h220q-30 350-220 560ZM1000 0H780q30 350 220 560Z","#8E3B36")+p("M400 0L250 560H750L600 0Z",G,'opacity=".18"')+r(100,560,800,140,"#8A6B45")
for i,x in enumerate((300,400,500,600,700)): o+=person(x,450,1.35,[W,G,B][i%3])
save("g-annual",1000,700,o)
o=r(0,0,800,800,S)+arch(150,80,500,720,N)+p("M300 220h200v110q0 100-100 110-100-10-100-110Z",G)+p("M300 250h-60q0 90 80 100M500 250h60q0 90-80 100","none",f'stroke="{G}" stroke-width="20"')+r(382,435,36,90,G)+r(320,520,160,40,W,6)+person(400,640,1.5,B)
for x,y in [(220,150),(590,200),(560,110),(230,420),(590,450)]: o+=c(x,y,11,G)
save("g-achieve",800,800,o)

o=r(0,0,1600,520,S)+arch(620,40,360,480,N)+p("M720 150h160v90q0 80-80 90-80-10-80-90Z",G)+p("M720 175h-48q0 70 65 80M880 175h48q0 70-65 80","none",f'stroke="{G}" stroke-width="16"')+r(786,325,28,70,G)+r(735,390,130,34,W,5)
o+=person(470,330,1.6,B)+person(1130,330,1.6,W,"#A9714C")
for x,y in [(330,120),(1270,150),(1180,80),(420,220),(1330,300),(260,330)]: o+=c(x,y,11,G)
save("g-achieve-wide",1600,520,o)
