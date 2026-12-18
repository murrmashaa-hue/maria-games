/* Ванная комната для Where Are They? — только комната, без персонажей */
var ITEMS=window.ITEMS||{};
ITEMS.bathroom={H:4.3,D:10,frame:[-600,-700,1200,840],solid:1,sunr:.22,sun:[-.40,.9,1.0],sunc:[2.7,2.45,2.05],bounces:5,tmax:32,glsl:CLOTH+`
#define ZW -4.2
/* 1 плитка стены 2 белая эмаль 3 пол 4 рама 5 вид 6 полотенце 7 дерево 8 ковёр 9 латунь 10 зеркало 11 утёнок 12 клюв 13 штукатурка 14 вода/пена 15 зелень 16 горшок */
float tub(vec3 p){vec3 q=p-vec3(0,1.15,0);float ta=1.+.10*(q.y);vec3 u=vec3(q.x/ta,q.y,q.z/ta);vec3 b=vec3(2.25,.78,.95);float o=bx(u,b,.55);float i=bx(u-vec3(0,.32,0),vec3(2.07,.85,.77),.5);float d=max(o,-i);
 vec2 e=abs(q.xz)-vec2(1.75,.45);float rr=length(max(e,0.))+min(max(e.x,e.y),0.)-.62;float rim=length(vec2(rr,q.y-.78))-.085;return min(max(d,q.y-.78),rim)*.8;}
vec2 map(vec3 p){vec2 r=vec2(p.y,3);vec3 q=p-vec3(0,0,ZW);
 vec3 w=q-vec3(-1.1,5.75,0);vec2 hw=vec2(1.45,1.35);float hole=max(abs(w.x)-hw.x,abs(w.y)-hw.y);
 float wall=max(max(q.z,-q.z-.5),-hole);r=U(r,vec2(wall,13));
 float ti=max(abs(q.z-.02)-.06,q.y-3.95);r=U(r,vec2(ti,1));r=U(r,vec2(bx(q-vec3(0,4.02,.06),vec3(20,.09,.11),.03),2));r=U(r,vec2(bx(q-vec3(0,.16,.08),vec3(20,.17,.05),.03),2));
 float fr=max(max(abs(w.x)-hw.x-.14,abs(w.y)-hw.y-.14),-hole-.10);fr=max(fr,abs(q.z+.02)-.09);float br=min(max(abs(w.x)-.06,abs(w.y)-hw.y),max(abs(w.y)-.05,abs(w.x)-hw.x));br=max(br,abs(q.z+.08)-.06);r=U(r,vec2(min(fr,br)-.012,4));
 r=U(r,vec2(bx(w-vec3(0,-1.52,.14),vec3(1.80,.07,.26),.03),4));r=U(r,vec2(q.z+.49,5));
 /* ванна слева */
 vec3 t=p-vec3(-4.35,0,-2.35);r=U(r,vec2(tub(t),2));vec3 a=vec3(abs(t.x)-1.55,t.y,abs(t.z)-.55);r=U(r,vec2(cap(a,vec3(0,.10,0),vec3(-.12,.48,-.08),.11,.17),9));
 float fo=max(bx(t-vec3(0,1.62,0),vec3(2.0,.16,.72),.1),-1.);fo=t.y>1.2?ell(t-vec3(-.1,1.72,0),vec3(1.95,.30,.70)):1.;vec3 fb1=t-vec3(-.1,1.80,0);float fm=1e3;for(int j=0;j<9;j++){float k=float(j);fm=smin(fm,length(fb1-vec3(-1.55+.39*k,.10*sin(k*2.3),.28*sin(k*1.7)))-(.30+.09*sin(k*3.1)),.12);}fm+=.03*ns(p*9.);r=U(r,vec2(min(fo,fm)*.8,14));
 /* кран */
 r=U(r,vec2(min(cap(t,vec3(1.75,1.9,-.75),vec3(1.75,2.65,-.75),.07,.07),min(cap(t,vec3(1.75,2.65,-.75),vec3(1.35,2.72,-.55),.07,.06),cap(t,vec3(1.35,2.72,-.55),vec3(1.28,2.50,-.5),.06,.07))),9));
 r=U(r,vec2(cap(t,vec3(1.52,2.05,-.75),vec3(1.98,2.05,-.75),.06,.06),9));
 /* утёнок */
 vec3 d=t-vec3(.75,2.42,.42);float du=smin(ell(d,vec3(.34,.23,.25)),length(d-vec3(-.16,.30,0))-.20,.07);du=smin(du,ell(d-vec3(.32,.12,0),vec3(.14,.08,.10)),.08);r=U(r,vec2(du*.8,11));r=U(r,vec2(ell(d-vec3(-.38,.27,0),vec3(.12,.045,.09))*.7,12));
 /* тумба с раковиной справа */
 vec3 s=p-vec3(3.65,0,-3.0);float cab=bx(s-vec3(0,1.15,0),vec3(1.45,.95,.85),.05);float gr=min(abs(s.x),1e3);float dv=max(abs(s.x)-.02,max(abs(s.y-1.15)-.8,-(s.z-.80)));cab=max(cab,-dv);r=U(r,vec2(cab,7));
 vec3 sx=vec3(abs(s.x),s.yz);r=U(r,vec2(bx(sx-vec3(.74,1.15,.86),vec3(.56,.68,.03),.02),7));r=U(r,vec2(length(sx-vec3(.24,1.30,.95))-.075,9));r=U(r,vec2(cap(vec3(abs(s.x)-1.25,s.y,abs(s.z)-.65),vec3(0,.05,0),vec3(0,.3,0),.08,.10),7));
 r=U(r,vec2(bx(s-vec3(0,2.17,.02),vec3(1.58,.08,.95),.04),2));float bo=max(ell(s-vec3(0,2.50,.12),vec3(.95,.42,.62)),s.y-2.62);bo=max(bo,-ell(s-vec3(0,2.62,.12),vec3(.84,.36,.52)));r=U(r,vec2(bo*.7,2));
 r=U(r,vec2(min(cap(s,vec3(0,2.25,-.62),vec3(0,3.0,-.62),.065,.065),cap(s,vec3(0,3.0,-.62),vec3(0,2.90,-.15),.065,.055)),9));
 /* зеркало */
 vec3 m=q-vec3(3.65,5.15,.10);float me=length(m.xy/vec2(1.12,1.28))-1.;r=U(r,vec2(max(me*1.1,abs(m.z)-.03)*.8,10));float mr=length(vec2(me*1.18,m.z-.03))-.105;r=U(r,vec2(mr*.8,7));
 /* полотенце на штанге между окном и зеркалом */
 r=U(r,vec2(cap(q,vec3(.55,3.35,.40),vec3(2.0,3.35,.40),.05,.05),9));vec3 k=q-vec3(1.27,2.45,.42);float tw=max(max(abs(abs(k.z)-.08-.02*sin(k.x*9.))-.035,abs(k.x)-.52),abs(k.y+.02)-.92);tw=min(tw,max(abs(length(vec2(k.z,k.y-.90))-.08)-.035,max(abs(k.x)-.52,.9-k.y)));r=U(r,vec2(tw*.7,6));
 /* цветок в горшке */
 vec3 g=p-vec3(6.6,0,-3.1);r=U(r,vec2(cyl(g-vec3(0,.5,0),.5,.46+.12*g.y,.05)*.8,16));float lf=1e3;for(int j=0;j<9;j++){float an=float(j)*2.4;vec3 h=g-vec3(0,1.,0);h.xz*=ro(an);float L1=.9+.25*sin(an*3.);h.xy*=ro(-.75+.35*sin(an*1.7));lf=min(lf,ell(h-vec3(0,L1,0),vec3(.24,L1,.05)));}r=U(r,vec2(lf*.6,15));
 vec3 c=p-vec3(-.1,0,-.75);float l=length(c.xz/vec2(2.6,1.0));float rg=max((l-1.)*1.,abs(c.y)-.05)-.015;if(rg<.1)rg+=.02*ns(c*vec3(30,10,30))+.012*sin(l*46.);r=U(r,vec2(rg*.7,8));
 return r;}
M mat(int i,vec3 p,vec3 n){M m;m.ro=.8;m.f=.02;m.sss=0.;m.e=vec3(0);m.c=vec3(.8);vec3 q=p-vec3(0,0,ZW);
 if(i==1){vec2 u=q.xy/vec2(.95,.48);u.x+=.5*mod(floor(u.y),2.);vec2 g=abs(fract(u)-.5);float e=smoothstep(.465,.485,max(g.x,(g.y-.5)*.48/.95+.5));float v=h1(vec3(floor(u),3.));m.c=mix(mix(vec3(.50,.67,.60),vec3(.60,.75,.68),v),vec3(.85,.84,.79),e);m.ro=.22;m.f=.04;}
 if(i==13)m.c=vec3(.90,.80,.60)*(.96+.08*fb(p*vec3(12,12,1)));
 if(i==2){m.c=vec3(.90,.89,.86);m.ro=.15;m.f=.05;}if(i==4){m.c=vec3(.88,.87,.84);m.ro=.35;m.f=.04;}
 if(i==3){float row=floor(p.z/.62+40.),off=h1(vec3(row,3,1))*4.;float px=(p.x+off)/3.6;float id=floor(px);float ez=abs(fract(p.z/.62)-.5)*.62,ex=abs(fract(px)-.5)*3.6;vec3 h=vec3(id,row,2);m.c=wood(vec3(p.x+h1(h)*30.,row*3.,p.z+h1(h+9.)*8.),vec3(.62,.40,.21),vec3(.84,.62,.36))*(.88+.22*h1(h+4.));m.c*=1.-.6*smoothstep(.296,.308,ez)-.5*smoothstep(1.788,1.80,ex);m.ro=.36;m.f=.04;}
 if(i==5){vec2 u=q.xy-vec2(-1.1,5.75);vec3 s=mix(vec3(.80,.90,.94),vec3(.36,.62,.88),smoothstep(-.8,1.4,u.y));float c=fb(vec3(u*vec2(1.1,2.)+7.,1.));s=mix(s,vec3(1.),smoothstep(.50,.72,c)*smoothstep(-.6,.3,u.y));float h=-.55+.35*fb(vec3(u.x*2.2,3.,1.));s=mix(s,mix(vec3(.22,.44,.10),vec3(.42,.60,.18),fb(vec3(u*8.,1.))),smoothstep(.05,-.05,u.y-h));m.c=vec3(0);m.e=s*1.75;m.f=0.;}
 if(i==6){float b=smoothstep(.02,.0,abs(abs(q.y-1.95)-.12)-.04);m.c=mix(vec3(.93,.70,.30),vec3(.96,.93,.86),b)*(.82+.3*weave(p*.8));m.sss=.15;}
 if(i==7){m.c=wood(p.yxz,vec3(.52,.29,.12),vec3(.78,.50,.24));m.ro=.38;m.f=.04;}
 if(i==8){vec3 g=p-vec3(-.1,0,-.75);float l=length(g.xz/vec2(2.6,1.0));m.c=mix(vec3(.95,.90,.80),vec3(.90,.62,.50),smoothstep(.02,.0,abs(l-.80)-.06));m.c*=.72+.45*ns(g*vec3(45,9,45));m.ro=.95;}
 if(i==9){m.c=vec3(.90,.66,.30);m.ro=.22;m.f=.6;}if(i==10){m.c=vec3(.93,.96,.97);m.ro=.02;m.f=.92;}
 if(i==11){m.c=vec3(.98,.72,.06);m.ro=.3;m.f=.04;vec3 d=p-vec3(-4.35,0,-2.35)-vec3(.75,2.42,.42);if(length(vec3(d.x,d.y,abs(d.z))-vec3(-.28,.35,.145))<.05)m.c=vec3(.02);}if(i==12){m.c=vec3(.95,.36,.06);m.ro=.3;}
 if(i==14){m.c=vec3(.92,.95,.97);m.sss=.3;m.ro=.5;}if(i==15){m.c=mix(vec3(.08,.28,.07),vec3(.22,.46,.12),ns(p*5.));m.ro=.4;m.f=.04;m.sss=.2;}if(i==16){m.c=vec3(.80,.40,.24);}
 return m;}`};
