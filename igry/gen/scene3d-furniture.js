/* Мебель и комната. frame: [x, y, ширина, высота] в px, (0,0) — середина снизу */
var ITEMS=window.ITEMS||{};
const FUR_={H:4.5,D:10,shadow:1};
const CLOTH=`float weave(vec3 p){return ns(p*vec3(55,90,55))*.6+ns(p*110.)*.4;}`;
Object.assign(ITEMS,{
bed:{...FUR_,frame:[-250,-250,500,290],glsl:CLOTH+`
float quiltD(vec3 p){vec3 q=p-vec3(.66,.98,-.85);float top=.07*sin(q.x*2.1+1.)*sin(q.z*2.7)+.05*fb3(q*2.2);
 vec2 g=vec2(q.x,q.z+q.y)*2.3;float st=abs(sin(g.x*PI*.5))*abs(sin(g.y*PI*.5));
 float d=bx(q+vec3(0,.16,0),vec3(1.28,.42,1.10),.17);d-=top+.05*pow(st,.45);d+=.03*sin(q.x*7.+2.*sin(q.y*3.))*smoothstep(.1,-.5,q.y)*smoothstep(.6,1.,q.z);return d*.7;}
vec2 map(vec3 p){
 vec3 q=p;vec2 r=vec2(1e3,0);
 q=p-vec3(-2.06,1.02,-.86);float ar=.16*cos(q.z*1.5);float hb=bx(q-vec3(0,ar*.5,0),vec3(.09,.98+ar*.5,1.0),.06);r=vec2(hb,1);
 r=U(r,vec2(cap(p,vec3(-2.06,.05,.10),vec3(-2.06,2.02,.10),.10,.10),1));r=U(r,vec2(length(p-vec3(-2.06,2.16,.10))-.13,1));
 q=p-vec3(2.02,.62,-.86);r=U(r,vec2(bx(q,vec3(.08,.48,1.0),.06),1));r=U(r,vec2(cap(p,vec3(2.02,.05,.10),vec3(2.02,1.12,.10),.095,.095),1));r=U(r,vec2(length(p-vec3(2.02,1.25,.10))-.125,1));
 r=U(r,vec2(bx(p-vec3(0,.50,.10),vec3(2.,.16,.05),.03),2));
 float mt=bx(p-vec3(0,.80,-.86),vec3(1.95,.27,.94),.14)+.006*fb3(p*9.);r=U(r,vec2(mt,3));
 q=p-vec3(-1.38,1.24,-.78);q.xy*=ro(-.16);float pl=ell(q,vec3(.60,.27,.86));vec3 q3=abs(q)/vec3(.60,1.,.86);pl=mix(pl,bx(q,vec3(.54,.22,.78),.2),.55)+.03*fb3(q*4.)-.03*sin(q.z*5.+q.x*3.)*.4;r=U(r,vec2(pl*.8,4));
 float qd=quiltD(p);r=U(r,vec2(qd,5));
 q=p-vec3(-.50,1.19,-.85);float fo=bx(q,vec3(.26,.10,1.13),.09)-.02*sin(q.z*6.+q.x*4.);float sd2=bx(p-vec3(-.50,.82,.27),vec3(.26,.42,.06),.05)-.015*sin(p.x*9.);r=U(r,vec2(min(fo,sd2)*.8,6));
 return r;}
M mat(int i,vec3 p,vec3 n){M m;m.ro=.8;m.f=.03;m.sss=0.;m.e=vec3(0);m.c=vec3(.8);
 if(i==1){m.c=wood(p.yxz,OAK);m.ro=.38;m.f=.04;}if(i==2){m.c=wood(p,OAK);m.ro=.38;m.f=.04;}
 if(i==3||i==4)m.c=vec3(.86,.85,.82)*(.93+.1*weave(p));
 if(i==5){m.c=vec3(.085,.26,.50);vec2 g=vec2(p.x-.66,p.z+.85+p.y-.98)*2.3;vec2 c=fract(g*.5+.25)-.5;float dd=length(c);m.c=mix(m.c,vec3(.78,.84,.88),smoothstep(.10,.085,dd));m.c*=.82+.3*weave(p);}
 if(i==6)m.c=vec3(.52,.70,.82)*(.88+.2*weave(p));return m;}`},
sofa:{...FUR_,frame:[-220,-230,440,270],glsl:CLOTH+`
float pil(vec3 p,vec3 b){float d=bx(p,b,min(b.y,min(b.x,b.z))*.8);vec2 u=p.xy/b.xy;return (d-.04*exp(-dot(u,u)*2.)+.012*fb3(p*5.))*.8;}
vec2 map(vec3 p){vec2 r;vec3 a=vec3(abs(p.x),p.yz);
 r=vec2(bx(p-vec3(0,.46,-.62),vec3(1.72,.24,.66),.08),1);
 r=U(r,vec2(bx(p-vec3(0,1.02,-1.22),vec3(1.72,.86,.22),.16),1));
 vec3 q=a-vec3(1.70,.70,-.62);float ar=bx(q,vec3(.22,.50,.72),.13);ar=smin(ar,cap(a,vec3(1.72,1.14,.02),vec3(1.72,1.14,-1.28),.25,.25),.10);r=U(r,vec2(ar,1));
 q=vec3(a.x-.75,p.y-.80,p.z+.50);r=U(r,vec2(pil(q,vec3(.735,.20,.64)),2));
 q=vec3(a.x-.75,p.y-1.34,p.z+.92);q.yz*=ro(-.16);r=U(r,vec2(pil(q,vec3(.72,.46,.22)),2));
 q=p-vec3(-1.02,1.24,-.52);q.xy*=ro(.32);q.yz*=ro(-.3);float pw=ell(q,vec3(.44,.42,.17));vec2 cc=abs(q.xy);pw=smin(pw,bx(q,vec3(.36,.36,.05),.05),.12);r=U(r,vec2(pw*.8,4));
 r=U(r,vec2(min(cap(a,vec3(1.62,.26,-.02),vec3(1.66,.03,.02),.075,.05),cap(a,vec3(1.62,.26,-1.2),vec3(1.66,.03,-1.24),.075,.05)),3));return r;}
M mat(int i,vec3 p,vec3 n){M m;m.ro=.85;m.f=.025;m.sss=0.;m.e=vec3(0);float w=weave(p);m.c=vec3(.20,.37,.19)*(.72+.5*w);if(i==2)m.c=vec3(.25,.44,.235)*(.72+.5*w);if(i==3){m.c=wood(p.yxz,OAK)*.8;m.ro=.4;}if(i==4){m.c=vec3(.86,.60,.20)*(.75+.45*w);}return m;}`},
desk:{...FUR_,frame:[-175,-225,350,260],glsl:`
vec2 map(vec3 p){vec2 r=vec2(bx(p-vec3(0,1.76,-.48),vec3(1.54,.065,.62),.035),1);
 r=U(r,vec2(bx(p-vec3(-.55,1.60,-.02),vec3(.75,.10,.03),.015),1));r=U(r,vec2(bx(p-vec3(-.55,1.20,-.98),vec3(.78,.46,.03),.015),1));
 r=U(r,vec2(min(bx(p-vec3(-1.24,.85,0.),vec3(.075,.85,.075),.02),bx(p-vec3(-1.24,.85,-.96),vec3(.075,.85,.075),.02)),2));
 r=U(r,vec2(bx(p-vec3(.80,.89,-.48),vec3(.62,.82,.54),.03),2));
 for(int k=0;k<3;k++){float y=1.42-float(k)*.50;vec3 q=p-vec3(.80,y,.075);r=U(r,vec2(bx(q,vec3(.54,.215,.035),.025),3.+float(k)));r=U(r,vec2(min(length(q-vec3(0,0,.10))-.062,cap(q,vec3(0),vec3(0,0,.09),.025,.025)),7));}
 return r;}
M mat(int i,vec3 p,vec3 n){M m;m.ro=.36;m.f=.045;m.sss=0.;m.e=vec3(0);if(i==1)m.c=wood(p,OAK)*1.06;if(i==2)m.c=wood(p.yxz+3.,OAK)*.88;if(i>2&&i<7)m.c=wood(p+float(i)*5.,OAK)*1.05;if(i==7){m.c=vec3(.78,.76,.70);m.ro=.2;m.f=.08;}return m;}`},
table:{...FUR_,frame:[-165,-225,330,265],glsl:`
vec2 map(vec3 p){vec3 q=p-vec3(0,1.77,-.50);float l=length(q.xz*vec2(1.,2.02));float d=max((l-1.46)*.5,abs(q.y)-.06);vec2 r=vec2(d-.015,1);
 l=length(q.xz*vec2(1.,2.25));r=U(r,vec2(max(abs(l-1.14)*.44-.03,abs(q.y+.15)-.11),2));
 vec3 a=vec3(abs(p.x),p.y,abs(p.z+.50));float y=p.y;float w=mix(.055,.095,smoothstep(0.,1.6,y))+.022*smoothstep(.06,.0,abs(y-1.28))+.018*smoothstep(.05,.0,abs(y-1.16))+.015*smoothstep(.05,0.,abs(y-.16));
 float lg=max(length(a.xz-vec2(.96+.10*(1.-y/1.7),.40+.10*(1.-y/1.7)))-w,max(-y,y-1.72));r=U(r,vec2(lg*.8,2));return r;}
M mat(int i,vec3 p,vec3 n){M m;m.ro=i==1?.30:.38;m.f=.045;m.sss=0.;m.e=vec3(0);m.c=i==1?wood(p,OAK)*1.06:wood(p.yxz+2.,OAK)*.9;return m;}`},
chair:{...FUR_,frame:[-90,-260,180,300],glsl:CLOTH+`
vec2 map(vec3 p){p.z+=.42;p.xz*=ro(.42);vec3 a=vec3(p.xy,abs(p.z));vec2 r;
 r=vec2(bx(p-vec3(0,.96,0),vec3(.50,.05,.46),.04),1);
 r=U(r,vec2(min(cap(a,vec3(.42,.93,.38),vec3(.46,.03,.41),.058,.042),cap(a,vec3(-.42,.95,.38),vec3(-.50,.03,.41),.058,.042)),2));
 r=U(r,vec2(cap(a,vec3(-.44,.95,.39),vec3(-.60,2.18,.39),.058,.05),2));
 r=U(r,vec2(min(cap(a,vec3(-.44,.45,.39),vec3(.43,.45,.39),.028,.028),cap(p,vec3(.44,.6,.39),vec3(.44,.6,-.39),.028,.028)),2));
 for(int k=0;k<3;k++){float y=1.34+float(k)*.36;vec3 q=p-vec3(-.46-.13*(y-.95)+.03-.06*(1.-pow(p.z/.4,2.)),y,0);r=U(r,vec2(bx(q,vec3(.028,k==2?.13:.085,.38),.025)*.85,1));}
 float cu=bx(p-vec3(.02,1.08,0),vec3(.46,.09,.42),.085)-.03*smoothstep(.5,0.,length(p.xz))+.006*fb3(p*8.);r=U(r,vec2(cu,3));return r;}
M mat(int i,vec3 p,vec3 n){M m;m.ro=.38;m.f=.045;m.sss=0.;m.e=vec3(0);if(i==1)m.c=wood(p.zxy,OAK);if(i==2)m.c=wood(p.yxz,OAK)*.92;if(i==3){m.c=vec3(.88,.52,.10)*(.75+.45*weave(p));m.ro=.85;m.f=.02;}return m;}`},
lamp:{...FUR_,frame:[-110,-152,220,180],glsl:CLOTH+`
vec2 map(vec3 p){float l=length(p.xz),y=p.y;vec2 r=vec2(cyl(p-vec3(0,.045,0),.045,.25,.03),1);
 float w=.05+.155*exp(-pow((y-.32)/.17,2.))+.04*exp(-pow((y-.07)/.06,2.));float b=max(l-w,max(y-.64,.03-y));r=U(r,vec2(b*.6,1));
 r=U(r,vec2(max(l-.042,max(y-.74,.6-y)),2));
 float t=(y-.66)/.66;float R2=mix(.46,.25,t);float s=max(abs(l-R2)*.94-.010,abs(y-.99)-.33);r=U(r,vec2(s*.9,3));
 r=U(r,vec2(min(length(vec2(l-.46,y-.665))-.016,length(vec2(l-.25,y-1.315))-.015),4));r=U(r,vec2(length(p-vec3(0,.95,0))-.11,5));return r;}
M mat(int i,vec3 p,vec3 n){M m;m.ro=.16;m.f=.06;m.sss=0.;m.e=vec3(0);m.c=vec3(.62,.11,.065)*(.85+.3*fb(p*6.));
 if(i==2){m.c=vec3(.75,.55,.25);m.ro=.25;m.f=.4;}if(i==3){float w=weave(p);m.c=vec3(.93,.74,.40);m.ro=.9;m.f=.02;float g=exp(-pow((p.y-.93)/.26,2.));m.e=vec3(1.25,.66,.22)*(.2+.85*g)*(.85+.3*w);}if(i==4){m.c=vec3(.80,.56,.24);m.ro=.7;}if(i==5)m.e=vec3(6.,4.6,2.6);return m;}`},
room:{H:4.5,D:10,frame:[-600,-640,1200,760],solid:1,sunr:.22,sun:[-.45,.9,.95],sunc:[2.5,2.4,2.2],bounces:5,tmax:30,glsl:CLOTH+`
#define ZW -4.24
/* 1 стена 2 плинтус 3 пол 4 рама 5 вид за окном 6 штора 7 карниз 8 ковёр */
vec2 map(vec3 p){vec2 r=vec2(p.y,3);
 vec3 q=p-vec3(0,0,ZW);float k=1.424;vec2 wc=vec2(0.,4.5+(4.0-1.18-0.+.0)*0.);
 /* окно: центр в кадре y≈238 px => мир */
 vec3 w=q-vec3(0,4.92,0);vec2 hw=vec2(2.0,1.55);
 float wall=max(-q.z*1.,0.)>0.?1e3:1e3;float hole=max(abs(w.x)-hw.x,abs(w.y)-hw.y);wall=max(q.z,-q.z-.5);wall=max(wall,-hole);r=U(r,vec2(wall,1));
 r=U(r,vec2(bx(q-vec3(0,.16,.04),vec3(20,.17,.05),.03),2));
 float fr=max(max(abs(w.x)-hw.x-.14,abs(w.y)-hw.y-.14),-max(abs(w.x)-hw.x+.10,abs(w.y)-hw.y+.10));fr=max(fr,abs(q.z+.02)-.09);
 float br=min(max(abs(w.x)-.07,abs(w.y)-hw.y),max(abs(w.y-.25)-.055,abs(w.x)-hw.x));br=max(br,abs(q.z+.08)-.06);r=U(r,vec2(min(fr,br)-.012,4));
 r=U(r,vec2(bx(w-vec3(0,-1.76,.14),vec3(2.40,.07,.26),.03),4));
 r=U(r,vec2(q.z+.49,5));
 float sx=abs(q.x);float t=clamp((6.72-q.y)/4.3,0.,1.);float cx=2.42+.16*t*t;float cw=.60-.10*sin(t*PI)+.05*t;float fold=.10*sin((sx-cx)/cw*9.+.8*sin(q.y*.9))+.04*sin((sx-cx)/cw*21.+q.y);
 float cu=max(max(abs(q.z-.34-fold)-.02,abs(sx-cx)-cw),max(q.y-6.72,2.6-q.y));r=U(r,vec2(cu*.42,6));
 r=U(r,vec2(cap(q,vec3(-3.35,6.77,.34),vec3(3.35,6.77,.34),.065,.065),7));r=U(r,vec2(length(vec3(sx,q.yz)-vec3(3.42,6.77,.34))-.13,7));
 vec3 g=p-vec3(0,.0,-.15);float l=length(g.xz/vec2(4.2,1.18));float rg=max((l-1.)*1.1,abs(g.y)-.045)-.015;if(rg<.1)rg+=.016*ns(g*vec3(34,10,34))+.012*sin(l*70.);r=U(r,vec2(rg*.7,8));
 return r;}
M mat(int i,vec3 p,vec3 n){M m;m.ro=.8;m.f=.02;m.sss=0.;m.e=vec3(0);m.c=vec3(.8);vec3 q=p-vec3(0,0,ZW);
 if(i==1){float s=smoothstep(-.02,.02,abs(fract(p.x*.36+.5)-.5)-.25);m.c=mix(vec3(.46,.62,.70),vec3(.56,.70,.76),s)*(.95+.1*fb(p*vec3(14,14,1)));}
 if(i==2||i==4){m.c=vec3(.84,.84,.82);m.ro=.35;m.f=.04;}
 if(i==3){float row=floor(p.z/.52+40.),off=h1(vec3(row,3,1))*4.;float px=(p.x+off)/3.2;float id=floor(px);float ez=abs(fract(p.z/.52)-.5)*.52,ex=abs(fract(px)-.5)*3.2;vec3 h=vec3(id,row,2);m.c=wood(vec3(p.x+h1(h)*30.,row*3.,p.z*1.+h1(h+9.)*8.),vec3(.60,.43,.27),vec3(.82,.64,.43))*(.86+.24*h1(h+4.));m.c*=1.-.65*smoothstep(.246,.259,ez)-.55*smoothstep(1.588,1.60,ex);m.ro=.36;m.f=.04;}
 if(i==5){vec2 u=q.xy-vec2(0,4.92);vec3 s=mix(vec3(.62,.82,.96),vec3(.20,.50,.86),smoothstep(-.8,1.6,u.y));float c=fb(vec3(u*vec2(.9,1.9)+3.,1.));s=mix(s,vec3(1.),smoothstep(.50,.72,c)*smoothstep(-.6,.3,u.y));
  float h=-.62+.28*sin(u.x*1.1+1.)+.05*fb(vec3(u*6.,3.));s=mix(s,mix(vec3(.16,.34,.10),vec3(.10,.24,.07),fb(vec3(u*7.,1.))),smoothstep(.03,-.03,u.y-h));float h2=-1.02+.2*sin(u.x*1.6-.6);s=mix(s,vec3(.24,.44,.10)*(.7+.6*fb(vec3(u*12.,6.))),smoothstep(.04,-.04,u.y-h2));m.c=vec3(0);m.e=s*1.75;m.f=0.;}
 if(i==6){m.c=vec3(.88,.72,.42)*(.85+.25*weave(p*.7));m.sss=.35;}
 if(i==7){m.c=wood(p,OAK)*.8;m.ro=.35;}
 if(i==8){vec3 g=p-vec3(0,0,-.15);float l=length(g.xz/vec2(4.2,1.18));m.c=mix(vec3(.52,.60,.44),vec3(.82,.80,.70),smoothstep(.012,.0,abs(l-.86)-.035)+smoothstep(.012,0.,abs(l-.74)-.008));m.c*=.7+.5*ns(g*vec3(45,9,45));m.ro=.95;}
 return m;}`}
});
