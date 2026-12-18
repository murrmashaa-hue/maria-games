/* Картинки для Pet Detective, What’s the weather like?, Monster Café и My Busy Week */
var ITEMS=window.ITEMS||{};
const OBJ={H:3,D:10,bounces:4,exp:.66,sat:1.14};
const PLATE=`vec2 plate(vec3 p,float r){float l=length(p.xz);float y=.05+.11*smoothstep(r*.62,r,l);return vec2(max(abs(p.y-y)-.022,l-r)*.7-.012,50);}
M pm(int i){M m;m.ro=.5;m.f=.04;m.sss=0.;m.e=vec3(0);m.c=vec3(.84,.85,.86);if(i==50){m.ro=.10;m.f=.06;}return m;}`;
Object.assign(ITEMS,{
/* питомец: v = вид (0 щенок, 1 котёнок, 2 мышонок), уши, хвост, глаза: 0 маленькое/короткое, 1 большое/длинное */
pet:{...ANI,frame:[-140,-268,280,280],glsl:`\n#define OPEN4 0.`+KIT+`
/* 1 шерсть 2 уши 3 нос 4 глаз 9 розовое 7 ошейник 8 медаль 10 голый хвост */
const float ER=.044+.084*V3;
float fur(int i){return i==1?.050:i==2?.055:0.;}float furF(int i){return i==2?80.:90.;}
vec3 comb(int i,vec3 p){return i==2?vec3(0,-1.,.1):p.y>.92?vec3(p.x*1.4,-.35+.9*(p.y-1.2),-.5):vec3(p.x*.4,-1.,.1);}
float tail(vec3 p){vec3 a=vec3(.18,.36,-.24);if(V2<.5){return V0>1.5?cap(p,a,vec3(.50,.40,-.22),.045,.018):smin(cap(p,a,vec3(.46,.50,-.22),.10,.09),length(p-vec3(.50,.54,-.22))-.095,.05);}
 float r=V0<.5?.085:V0<1.5?.075:.035;vec3 b=vec3(.60,.30,-.26),c=vec3(.88,.62,-.24),d=vec3(.84,1.06,-.20),e=vec3(1.02,1.36,-.18);float t=smin(cap(p,a,b,r,r),cap(p,b,c,r,r*1.05),.10);t=smin(t,cap(p,c,d,r*1.05,r*.95),.10);t=smin(t,cap(p,d,e,r*.95,r*.45),.10);return t;}
vec2 map(vec3 p){vec3 h=p-vec3(0,1.28,.02);vec3 a=vec3(abs(h.x),h.yz);
 float b=ell(p-vec3(0,.54,-.04),vec3(.325,.42,.30));b=smin(b,ell(p-vec3(0,.74,.03),vec3(.27,.26,.24)),.16);
 for(int k=0;k<2;k++){float s=k==0?-1.:1.;vec3 B=vec3(s*.20,.10,.04);b=smin(b,cap(p,vec3(s*.17,.36,0.),B,.15,.095),.10);b=smin(b,ell(p-B-vec3(s*.01,-.03,.075),vec3(.112,.075,.16)),.05);
  vec3 d=adir(s,.30,.30),S0=vec3(s*.24,.84,.02),E=S0+d*.23,Hh=E+normalize(d+vec3(0,.10,.35))*.21;b=smin(b,min(cap(p,S0,E,.10,.082),cap(p,E,Hh,.082,.082)),.09);}
 float T=tail(p);vec2 r=vec2(1e3,0);if(V0<1.5)b=smin(b,T,.05);else r=vec2(T,10);
 float hd=ell(h,V0<1.5?vec3(.415,.375,.37):vec3(.39,.36,.36));hd=smin(hd,ell(a-vec3(.20,-.12,.14),vec3(.21,.18,.20)),.14);
 float mz;if(V0<.5)mz=smin(ell(h-vec3(0,-.14,.35),vec3(.165,.125,.20)),ell(a-vec3(.07,-.165,.41),vec3(.090,.080,.12)),.05);
 else if(V0<1.5)mz=smin(ell(h-vec3(0,-.14,.30),vec3(.13,.09,.14)),ell(a-vec3(.062,-.155,.36),vec3(.078,.062,.07)),.04);
 else mz=smin(ell(h-vec3(0,-.13,.33),vec3(.15,.12,.19)),ell(h-vec3(0,-.12,.47),vec3(.085,.072,.08)),.08);
 hd=smin(hd,mz,.10);vec3 Q=vec3(.160,.045,.315+(.079-ER)*.9);hd=smax(hd,-ell(a-Q-vec3(0,.004,.055),vec3(ER+.006,ER+.004,ER+.004)),.03);b=smin(b,hd,.05);r=U(r,vec2(b*.85,1));
 if(V0<.5){float K=V1>.5?1.42:.60;vec3 e=a-vec3(.345+.035*V1,.17-.03*V1,-.02);e/=K;float er=ell(e-vec3(.045,-.22,.02),vec3(.088,.27,.15));er=smin(er,ell(e-vec3(-.01,.0,.0),vec3(.09,.09,.12)),.12);r=U(r,vec2(er*K*.8,2));}
 else if(V0<1.5){float K=V1>.5?1.55:.62;vec3 A=vec3(.235,.25,-.02),Bt=A+vec3(.11,.30,0.)*K;vec3 q=a;q.z=(q.z+.02)*2.0-.02;float er=cap(q,A,Bt,.135*K,.012)*.5;r=U(r,vec2(er,2));vec3 q2=a-vec3(0,-.01,.052*K+.01);q2.z=(q2.z+.02)*2.6-.02;r=U(r,vec2(cap(q2,A+vec3(0,.02,0),Bt-vec3(.02,.08,0)*K,.085*K,.006)*.38,9));}
 else{float K=V1>.5?.335:.135;vec3 C=vec3(.30+K*.50,.26+K*.62,-.04);r=U(r,vec2(ell(a-C,vec3(K,K*1.02,.055)),2));r=U(r,vec2(ell(a-C-vec3(0,0,.050),vec3(K*.76,K*.78,.030)),9));}
 vec3 N=V0<.5?vec3(0,-.055,.545):V0<1.5?vec3(0,-.105,.425):vec3(0,-.095,.555);vec3 nr=V0<.5?vec3(.072,.050,.048):V0<1.5?vec3(.040,.028,.026):vec3(.046,.040,.036);r=U(r,vec2(ell(h-N,nr),3));
 r=U(r,vec2(length(a-Q)-ER,4));
 if(V0>.5){float w=1e3;for(int k=0;k<3;k++){float z=float(k)-1.;vec3 A=vec3(.09,-.145+z*.025,.385);w=min(w,cap(a,A,A+vec3(.30,.03+z*.075,-.04),.0045,.002));}r=U(r,vec2(w,11));}
 vec3 c=p-vec3(0,.915,.0);c.yz*=ro(.20);r=U(r,vec2(length(vec2(length(c.xz*vec2(1.,1.08))-.275,c.y*.62))-.030,7));vec3 m=p-vec3(0,.79,.325);m.yz*=ro(.2);r=U(r,vec2(cyl(m.xzy,.012,.062,.010),8));return r;}
M mat(int i,vec3 p,vec3 n){vec3 h=p-vec3(0,1.28,.02);M m;m.ro=.7;m.f=.04;m.sss=0.;m.e=vec3(0);vec3 gold=V0<.5?vec3(.66,.36,.125):V0<1.5?vec3(.30,.31,.34):vec3(.40,.24,.145),cream=V0<.5?vec3(.90,.74,.50):V0<1.5?vec3(.86,.86,.86):vec3(.86,.72,.58);
 if(i==1){float k=.16*(fb3(p*7.)-.5);float my=V0<.5?-.232:V0<1.5?-.205:-.215;float sm=smoothstep(.016,.005,abs(h.y-my-6.5*(abs(h.x)-.055)*(abs(h.x)-.055)))*smoothstep(.15,.11,abs(h.x))*step(.25,h.z);sm+=smoothstep(.012,.005,abs(h.x))*step(.3,h.z)*smoothstep(my,my+.02,h.y)*step(h.y,-.10);
  float bl=smoothstep(.10,-.06,abs(p.x)-.17+k)*step(p.y,.95)*smoothstep(-.05,.1,p.z);float mz=smoothstep(.28,.16,length((h-vec3(0,-.17,.38))*vec3(1.,1.15,.9))+k*.6);float ft=smoothstep(.17,.10,p.y+k);float bz=V0<.5?smoothstep(.065,.03,abs(h.x)+k*.3)*smoothstep(-.1,.05,h.y)*smoothstep(.36,.22,h.y)*step(.1,h.z):0.;
  vec3 g=gold*(.85+.4*fb3(p*4.));if(V0>.5&&V0<1.5){float st=smoothstep(.15,.55,sin((p.y>.95?h.y*1.+abs(h.x)*1.5:p.y)*27.+2.5*fb3(p*3.)));float on=p.y>.95?smoothstep(.10,.25,h.y+.35*abs(h.x)):1.;g*=1.-.62*st*on;}
  m.c=mix(g,cream,clamp(max(max(bl,mz),max(bz,ft)),0.,1.));m.c*=1.-.88*clamp(sm,0.,1.);}
 if(i==2)m.c=V0<.5?vec3(.36,.16,.048)*(.8+.5*fb3(p*6.)):gold*(.80+.4*fb3(p*6.));
 if(i==3){m.c=V0<.5?vec3(.012,.010,.011):vec3(.80,.30,.32);m.ro=.30;m.f=.06;}
 if(i==4){vec3 q=vec3(abs(h.x),h.yz)-vec3(.160,.045,.315+(.079-ER)*.9);q.x*=sign(h.x);m.ro=.04;m.f=.06;m.c=iris(q,ER,V0<.5?vec3(.16,.062,.018):V0<1.5?vec3(.16,.42,.10):vec3(.05,.03,.02),vec3(sign(h.x)*-.10,.04,V0>1.5?.62:.48));}
 if(i==9||i==10){m.c=vec3(.86,.48,.44)*(.9+.2*fb3(p*14.));m.ro=.5;m.sss=.2;}if(i==11){m.c=vec3(.75);}
 if(i==7){m.c=(V0<.5?vec3(.62,.03,.025):V0<1.5?vec3(.03,.22,.60):vec3(.06,.42,.16))*(.8+.3*ns(p*80.));m.ro=.5;}if(i==8){m.c=vec3(.95,.62,.16);m.ro=.18;m.f=.65;}return m;}`},

/* гость кафе: v = номер 0..3; pose 0 спокоен, 4 рад, 5 не нравится */
guest:{...ANI,frame:[-140,-268,280,280],glsl:`\n#define OPEN4 1.`+KIT+`
/* 1 шерсть 2 рог 4 глаз 5 рот 6 язык 7 бант 8 зуб 9 веко */
float fur(int i){return i==1?.075:i==9?.02:0.;}float furF(int i){return 60.;}vec3 comb(int i,vec3 p){return vec3(p.x*.8,p.y>1.45?.5:-1.,.1);}
#define YUM (POSE==4)
#define YUK (POSE==5)
const float EY=V0<.5?.0:V0<1.5?.155:V0<2.5?.19:.165;const float EZ=V0<.5?.20:V0<1.5?.135:V0<2.5?.12:.14;
vec3 EC(){return V0<.5?vec3(0.,1.36,.44):vec3(EY,1.36,.42);}
vec2 map(vec3 p){vec3 a=vec3(abs(p.x),p.yz);float tall=V0>.5&&V0<1.5?.10:0.;
 float b=ell(p-vec3(0,.66,-.02),vec3(.56,.60,.48));b=smin(b,ell(p-vec3(0,1.24+tall*.3,.0),vec3(.50,.46+tall,.44)),.30);
 for(int k=0;k<2;k++){float s=k==0?-1.:1.;b=smin(b,cap(p,vec3(s*.22,.3,.02),vec3(s*.25,.10,.06),.17,.13),.08);b=smin(b,ell(p-vec3(s*.26,.075,.17),vec3(.15,.085,.19)),.05);
  vec3 S0=vec3(s*.46,.92,.06),E=YUM?vec3(s*.74,1.12,.16):YUK?vec3(s*.62,.80,.30):vec3(s*.66,.68,.14),Hh=YUM?vec3(s*.82,1.42,.22):YUK?vec3(s*.34,.92,.56):vec3(s*.66,.46,.26);b=smin(b,min(cap(p,S0,E,.115,.10),cap(p,E,Hh,.10,.10)),.08);b=smin(b,length(p-Hh)-.125,.04);}
 vec3 e0=EC();b=smax(b,-(length((V0<.5?p:a)-e0-vec3(0,0,.05))-EZ*1.02),.03);
 vec3 mo=p-vec3(0,V0<.5?1.02:1.06,.44);if(YUM)b=smax(b,-max(ell(mo,vec3(.24,.20,.30)),mo.y-.05),.03);
 vec2 r=vec2(b*.85,1);if(YUM){r=U(r,vec2(max(ell(mo-vec3(0,0,-.08),vec3(.25,.21,.22)),mo.y-.045),5));r=U(r,vec2(ell(mo-vec3(0,-.14,-.0),vec3(.13,.055,.14)),6));}
 vec3 tt=vec3(abs(mo.x)-.10,mo.y-(YUM?.0:-.035),mo.z-.03);if(!YUK)r=U(r,vec2(cap(tt,vec3(0,.05,.0),vec3(0,-.035,.02),.030,.012),8));
 if(V0<.5){r=U(r,vec2(cap(a,vec3(.26,1.60,0),vec3(.42,1.90,.02),.085,.02)-.008*abs(sin(p.y*38.)),2));}
 else if(V0<1.5){r=U(r,vec2(cap(a,vec3(.16,1.70,0),vec3(.24,1.98,.0),.022,.018),2));r=U(r,vec2(length(a-vec3(.24,2.02,0))-.075,3));}
 else if(V0<2.5){float er=ell(a-vec3(.47,1.52,-.02),vec3(.17,.20,.09));r=U(r,vec2(er,1));r=U(r,vec2(ell(a-vec3(.48,1.52,.07),vec3(.10,.125,.03)),3));}
 else{r=U(r,vec2(cap(p,vec3(0,1.62,.1),vec3(0,1.94,.06),.09,.015)-.008*abs(sin(p.y*38.)),2));r=U(r,vec2(ell(a-vec3(.44,1.50,-.02),vec3(.09,.17,.07)),1));}
 if(V0<.5||(V0>1.5&&V0<2.5)){vec3 q=p-vec3(0,.86,.60);vec3 w=vec3(abs(q.x),q.yz);float bo=ell(w-vec3(.13,0,0),vec3(.13,.095,.06));bo=min(bo,length(q)-.045);r=U(r,vec2(bo*.8,7));}
 else{vec3 q=p-vec3(.30,V0<2.?1.66:1.58,.26);q.xy*=ro(.45);vec3 w=vec3(abs(q.x),q.yz);float bo=min(ell(w-vec3(.12,0,0),vec3(.13,.105,.06)),length(q)-.05);r=U(r,vec2(bo*.8,7));}
 vec3 q=V0<.5?p:a;r=U(r,vec2(length(q-e0)-EZ*.97,4));
 if(YUK){vec3 l=q-e0;float li=max(length(l)-EZ*1.05,-(l.y-EZ*.10+abs(p.x)*-.25));r=U(r,vec2(li,9));}
 if(V0>.5&&V0<1.5||V0>2.5){if(!YUK)for(int k=0;k<3;k++){float z=float(k);vec3 A=e0+vec3(EZ*(.45+z*.22),EZ*(.86-z*.20),EZ*.40);r=U(r,vec2(cap(a,A,A+vec3(.05+.02*z,.075-.02*z,.02),.014,.004),12));}}
 return r;}
M mat(int i,vec3 p,vec3 n){M m;m.ro=.7;m.f=.04;m.sss=0.;m.e=vec3(0);vec3 c1=V0<.5?vec3(.10,.36,.75):V0<1.5?vec3(.84,.24,.46):V0<2.5?vec3(.90,.40,.05):vec3(.40,.18,.68);vec3 c2=V0<.5?vec3(.62,.82,.95):V0<1.5?vec3(.98,.74,.78):V0<2.5?vec3(.98,.80,.48):vec3(.80,.66,.94);
 if(i==1||i==9){float k=.14*(fb3(p*6.)-.5);float bl=smoothstep(.07,-.07,length((p.xy-vec2(0,.58))*vec2(1.,.92))-.32+k)*smoothstep(.0,.15,p.z);m.c=mix(c1*(.75+.5*fb3(p*3.)),c2,bl);if(V0>1.5&&V0<2.5&&p.z<.2){float st=smoothstep(.2,.6,sin(p.y*15.+2.*fb3(p*3.)));m.c*=1.-.5*st*step(abs(p.x),9.);}if(V0>2.5){float sp=smoothstep(.30,.22,wo(p*2.6+3.));m.c=mix(m.c,c2,sp*(1.-bl)*.7*step(p.z,.35));}
  if(i==1&&!YUM){vec2 q=p.xy-vec2(0,V0<.5?1.02:1.06);float my=YUK?.045-.9*q.x*q.x+.016*sin(q.x*46.):-.04+1.5*q.x*q.x;float l=smoothstep(.026,.012,abs(q.y-my))*smoothstep(.20,.16,abs(q.x))*step(.2,p.z);m.c*=1.-.95*l;}
  float ch=exp(-pow(length(vec2(abs(p.x)-.33,p.y-1.13))/.07,2.))*step(.1,p.z);m.c=mix(m.c,vec3(.95,.35,.35),ch*.45);}
 if(i==2){m.c=vec3(.90,.74,.46);m.ro=.35;}if(i==3){m.c=V0<2.?vec3(.98,.68,.12):vec3(.96,.62,.52);m.ro=.3;}if(i==8){m.c=vec3(.92,.90,.82);m.ro=.2;}if(i==12)m.c=vec3(.02);
 if(i==5){m.c=vec3(.22,.02,.04);m.ro=.4;}if(i==6){m.c=vec3(.85,.22,.26);m.ro=.3;}if(i==7){m.c=V0<.5?vec3(.80,.05,.05):V0<1.5?vec3(.98,.80,.12):V0<2.5?vec3(.05,.42,.36):vec3(.98,.35,.55);m.ro=.5;}
 if(i==4){vec3 e=EC();vec3 q=p-e;if(V0>.5)q=vec3(p.x-sign(p.x)*e.x,p.yz-e.yz);m.ro=.04;m.f=.06;m.c=iris(q,EZ*.97,V0<.5?vec3(.35,.20,.04):V0<1.5?vec3(.10,.35,.60):V0<2.5?vec3(.10,.42,.12):vec3(.42,.25,.05),vec3(V0<.5?0.:sign(p.x)*-.2,YUK?-.2:.05,.50));}
 return m;}`},

/* ---------- еда ---------- */
pizza:{...OBJ,frame:[-130,-130,260,260],glsl:PLATE+`
vec3 P(vec3 p){p.yz*=ro(-.88);p.xz*=ro(.3);return p;}
vec2 map(vec3 w){vec3 p=P(w);float l=length(p.xz),a=atan(p.z,p.x);float R0=1.06+.02*sin(a*5.)+.015*sin(a*9.);float cut=1e3;for(int k=0;k<3;k++){vec2 d=vec2(cos(float(k)*PI/3.+.2),sin(float(k)*PI/3.+.2));cut=min(cut,abs(dot(p.xz,d)));}
 float b=max(abs(p.y)-.05,l-R0);b=smin(b,length(vec2(l-R0,p.y-.04))-.105,.05)-.02*fb3(p*7.);b=smax(b,-(cut-.012),.02);vec2 r=vec2(b*.8,1);
 float ch=max(abs(p.y-.06-.03*fb3(p*6.))-.04,l-R0+.07+.03*sin(a*13.));ch=smax(ch,-(cut-.014),.02);r=U(r,vec2(ch*.7,2));
 for(int k=0;k<9;k++){float f=float(k),R1=k<3?.36:.76,an=k<3?f*2.09+.75:f*1.047+.75+.5;vec3 q=p-vec3(cos(an)*R1,.115,sin(an)*R1);r=U(r,vec2(cyl(q,.018,.155,.012)-.006*fb3(q*20.),3));}
 for(int k=0;k<7;k++){float f=float(k);float an=f*2.4+.2,R1=.22+.62*fract(f*.618);vec3 q=p-vec3(cos(an)*R1,.13,sin(an)*R1);q.xz*=ro(f);r=U(r,vec2(ell(q,vec3(.095,.016,.045))*.7,4));}return r;}
M mat(int i,vec3 w,vec3 n){vec3 p=P(w);M m=pm(i);if(i==1){m.c=mix(vec3(.86,.56,.24),vec3(.60,.28,.07),smoothstep(.35,.75,fb(p*4.)));m.ro=.6;}
 if(i==2){m.c=mix(vec3(1.,.72,.20),vec3(.95,.50,.10),smoothstep(.4,.75,fb(p*5.)));m.c=mix(m.c,vec3(.78,.10,.03),smoothstep(.56,.66,fb(p*3.+7.))*.8);m.ro=.30;m.f=.05;}if(i==3){m.c=mix(vec3(.62,.055,.03),vec3(.80,.18,.09),smoothstep(.5,.7,fb(p*14.)));m.ro=.25;m.f=.05;}if(i==4){m.c=vec3(.07,.30,.03);m.ro=.4;m.sss=.2;}return m;}`},
cake:{...OBJ,frame:[-130,-200,260,235],shadow:0,glsl:PLATE+`
vec2 map(vec3 p){vec2 r=plate(p,1.12);float l=length(p.xz),a=atan(p.z,p.x);r=U(r,vec2(cyl(p-vec3(0,.52,0),.42,.80,.05)+.012*fb3(p*12.),1));
 r=U(r,vec2(length(vec2(l-.79,p.y-.50))-.045+.012*sin(a*40.),2));float dr=.20+.13*sin(a*7.)+.07*sin(a*12.+1.);float ic=max(cyl(p-vec3(0,.96,0),.06+.0,.83,.05),-1.);float sk=max(abs(l-.805)-.035,max(p.y-.98,.98-dr-p.y));r=U(r,vec2(smin(ic,sk,.05)*.6,3));
 float bb=2.*PI/8.,id=floor(a/bb+.5),an=a-id*bb;vec3 q=vec3(l*cos(an)-.62,p.y-1.10,l*sin(an));float sw=length(q.xz);r=U(r,vec2((max(length(q*vec3(1.,.9,1.))-.125,-q.y-.09)+.02*abs(sin(atan(q.z,q.x)*4.+q.y*20.)))*.6,2));
 vec3 s=p-vec3(0,1.24,0);float st=ell(s-vec3(0,0,0),vec3(.21,.26,.21));st=smin(st,ell(s-vec3(0,.08,0),vec3(.24,.15,.24)),.1)+.012*smoothstep(.3,.1,wo(s*11.));r=U(r,vec2(st*.8,4));float lf=max(abs(s.y-.235+.25*dot(s.xz,s.xz))-.016,length(s.xz)-(.09+.10*abs(cos(atan(s.z,s.x)*2.5))));r=U(r,vec2(lf*.5,5));return r;}
M mat(int i,vec3 p,vec3 n){M m=pm(i);if(i==1){m.c=mix(vec3(.93,.70,.36),vec3(.82,.50,.20),fb(p*9.));m.ro=.8;}if(i==2){m.c=vec3(.95,.90,.84);m.ro=.4;m.sss=.15;}if(i==3){m.c=vec3(.93,.34,.48);m.ro=.16;m.f=.05;m.sss=.1;}
 if(i==4){m.c=mix(vec3(.82,.02,.02),vec3(.95,.60,.22),smoothstep(.13,.06,wo((p-vec3(0,1.24,0))*11.)));m.ro=.15;m.f=.06;}if(i==5){m.c=vec3(.10,.38,.04);m.sss=.2;}return m;}`},
jelly:{...OBJ,frame:[-130,-180,260,215],sky:`vec3 sky(vec3 d){vec3 c=mix(vec3(.85,.80,.76),vec3(.95,1.,1.08),smoothstep(-.4,.6,d.y))*.85;c+=3.5*smoothstep(.92,.95,dot(d,normalize(vec3(-.5,.75,.6))));c+=1.5*smoothstep(.86,.93,dot(d,normalize(vec3(.95,.25,.35))));return c;}`,glsl:PLATE+`
float J(vec3 p){float l=length(p.xz),a=atan(p.z,p.x);float y=clamp((p.y-.08)/1.05,0.,1.);float w=mix(.86,.50,y*y*.9+.1*y);float rb=.055*pow(abs(cos(a*6.)),.8)*smoothstep(1.,.75,y);float d=max(l-w+.06-rb,abs(p.y-.62)-.54);float q=length(max(vec2(l-w+.16-rb,abs(p.y-.62)-.42),0.))-.12+min(max(l-w+.16-rb,abs(p.y-.62)-.42),0.);float dm=length(vec2(l,(p.y-1.14)*1.4))-.20;return smax(q,-dm,.06)*.75;}
vec2 map(vec3 p){vec2 r=plate(p,1.14);r=U(r,vec2(J(p),1));vec3 q=p-vec3(0,1.18,0);r=U(r,vec2((ell(q,vec3(.20,.14,.20))+.02*sin(atan(q.z,q.x)*6.+q.y*30.))*.6,2));r=U(r,vec2(length(q-vec3(0,.20,0))-.115,3));r=U(r,vec2(cap(q,vec3(0,.28,0),vec3(.12,.52,.02),.013,.013),4));return r;}
M mat(int i,vec3 p,vec3 n){M m=pm(i);if(i==1){float y=(p.y-.1)/1.;m.c=mix(vec3(.05,.46,.06),vec3(.22,.80,.10),y*.8+.2*fb3(p*2.));m.ro=.05;m.f=.07;m.sss=.45;m.e=vec3(.02,.10,.01)*(.35+.65*y);}if(i==2){m.c=vec3(.96,.94,.90);m.sss=.2;}if(i==3){m.c=vec3(.72,.01,.03);m.ro=.08;m.f=.06;}if(i==4)m.c=vec3(.25,.30,.06);return m;}`},
sausages:{...OBJ,H:4.6,frame:[-130,-110,260,170],glsl:PLATE+`
float sg(vec3 p,float k){p.x+=.0;p.z-=.16*p.x*p.x*(k<1.5?1.:-.6);float x=clamp(p.x,-.56,.56);float d=length(p-vec3(x,0,0))-.185;d=min(d,length(p-vec3(sign(p.x)*.77,0,0))-.035);d+=.013*smoothstep(.10,.0,abs(fract(p.x*3.2+p.z*.6)-.5)-.05)*step(0.,p.y);return d*.8;}
vec2 map(vec3 p){vec2 r=plate(p,1.2);vec3 q=p-vec3(-.02,.30,-.42);q.xz*=ro(.10);r=U(r,vec2(sg(q,0.),1));q=p-vec3(.05,.30,.02);q.xz*=ro(-.06);r=U(r,vec2(sg(q,1.),1));q=p-vec3(-.04,.30,.46);q.xz*=ro(.12);r=U(r,vec2(sg(q,2.),1));return r;}
M mat(int i,vec3 p,vec3 n){M m=pm(i);if(i==1){m.c=mix(vec3(.62,.19,.075),vec3(.36,.085,.03),smoothstep(.35,.7,fb(p*4.)));m.c*=.8+.35*fb(p*18.);m.ro=.16;m.f=.06;}return m;}`},
icecream:{...OBJ,H:2,frame:[-100,-215,200,240],glsl:PLATE+`
vec2 map(vec3 p){float l=length(p.xz),a=atan(p.z,p.x);float y=p.y;float w=mix(.04,.42,clamp(y/1.02,0.,1.));float gr=.014*max(smoothstep(.2,.05,abs(fract(a*14./(2.*PI)+y*2.6)-.5)-.0),smoothstep(.2,.05,abs(fract(a*14./(2.*PI)-y*2.6)-.5)));float d=max(l-w-gr,max(y-1.02,-y));vec2 r=vec2(d*.7,1);r=U(r,vec2(length(vec2(l-.42,y-1.0))-.045,1));
 float s1=length(p-vec3(0,1.24,0))-.44;s1=smin(s1,length(vec2(l-.40,y-1.07))-.075-.025*sin(a*9.),.08)+.05*(fb(p*5.)-.5);r=U(r,vec2(s1*.7,2));float s2=length(p-vec3(.02,1.72,0))-.36;s2=smin(s2,length(vec2(length(p.xz-vec2(.02,0))-.33,y-1.58))-.06-.02*sin(a*8.+2.),.07)+.05*(fb(p*5.+4.)-.5);r=U(r,vec2(s2*.7,3));return r;}
M mat(int i,vec3 p,vec3 n){M m=pm(i);if(i==1){m.c=mix(vec3(.80,.48,.17),vec3(.62,.30,.08),fb(p*6.));m.ro=.6;}if(i==2){m.c=vec3(.96,.86,.62)*(.95+.1*fb(p*20.));m.ro=.4;m.sss=.15;}if(i==3){m.c=mix(vec3(.94,.42,.50),vec3(.80,.10,.18),smoothstep(.62,.72,fb(p*9.)));m.ro=.4;m.sss=.15;}return m;}`},
milk:{...OBJ,H:2.6,frame:[-100,-195,200,225],glsl:PLATE+`
vec2 map(vec3 p){float l=length(p.xz),y=p.y;float w=mix(.40,.50,clamp(y/1.5,0.,1.));vec2 r=vec2(max(l-w,abs(y-.76)-.68)*.95,1);float g=max(abs(l-w-.02)-.012,abs(y-.80)-.80);r=U(r,vec2(max(max(g,1.42-y),p.z+.10),2));r=U(r,vec2(cyl(p-vec3(0,.04,0),.04,.42,.03),2));r=U(r,vec2(length(vec2(l-.525,y-1.60))-.012,2));
 vec3 A=vec3(-.12,.9,.1),B=vec3(.36,2.0,-.12);r=U(r,vec2(cap(p,A,B,.055,.055),3));return r;}
M mat(int i,vec3 p,vec3 n){M m=pm(i);if(i==1){m.c=vec3(.93,.92,.88);m.ro=.08;m.f=.06;m.sss=.15;}if(i==2){m.c=vec3(.70,.82,.88);m.ro=.05;m.f=.10;m.sss=.5;m.e=vec3(.06,.08,.09);}if(i==3){m.c=fract(p.y*3.2+atan(p.z,p.x)*.0)<.5?vec3(.85,.04,.05):vec3(.94);m.ro=.3;}return m;}`},
pasta:{...OBJ,H:4.4,frame:[-135,-130,270,190],glsl:PLATE+`
vec2 map(vec3 p){vec2 r=plate(p,1.2);float l=length(p.xz),a=atan(p.z,p.x);float h=ell(p-vec3(0,.16,0),vec3(.90,.48,.84));
 vec3 q=p+.16*vec3(sin(p.z*5.+p.y*4.),sin(p.x*6.),sin(p.x*5.+2.));float v1=length(q.xz-vec2(.10,.05)),v2=length(q.xz-vec2(-.30,.35)),v3=length(q.xz-vec2(.35,-.45));float w=ns(p*2.6);float u=w<.42?v1*11.:w<.62?v2*11.:v3*11.;float st=sqrt(max(0.,1.-pow(abs(fract(u)-.5)*2.,2.)));r=U(r,vec2((h+.02-.055*st)*.45,1));
 float sc=ell(p-vec3(.02,.60,.04),vec3(.46+.06*sin(a*5.),.15,.42+.05*sin(a*4.)))+.07*(fb(p*5.)-.5);r=U(r,vec2(sc*.6,2));
 for(int k=0;k<2;k++){vec3 s=p-vec3(.04+(float(k)-.5)*.22,.80,.06);s.xz*=ro(float(k)*2.4+.4);s.xy*=ro(.25);r=U(r,vec2(ell(s,vec3(.20,.03,.10))*.6,4));}return r;}
M mat(int i,vec3 p,vec3 n){M m=pm(i);if(i==1){m.c=mix(vec3(.96,.70,.28),vec3(.98,.80,.44),fb(p*7.));m.ro=.28;m.f=.045;m.sss=.1;}if(i==2){m.c=mix(vec3(.72,.05,.015),vec3(.86,.18,.04),fb(p*8.));m.ro=.18;m.f=.06;}if(i==4){m.c=vec3(.06,.34,.03);m.ro=.35;m.sss=.2;}return m;}`},

/* ---------- предметы недели ---------- */
football:{...OBJ,frame:[-115,-215,230,230],glsl:PLATE+`
vec2 ic(vec3 n){float G=1.618034;float b=-1.,c=-1.;vec3 k=normalize(vec3(0,1,G));for(int i=0;i<12;i++){float s1=mod(float(i),2.)<1.?1.:-1.,s2=mod(floor(float(i)/2.),2.)<1.?1.:-1.;vec3 v=vec3(0,k.y*s1,k.z*s2);int j=i/4;if(j==1)v=v.yzx;if(j==2)v=v.zxy;float d=dot(n,v);if(d>b){c=b;b=d;}else if(d>c)c=d;}return vec2(b,c);}
float seam(vec3 n,out float blk){float G=1.618034;vec3 k=normalize(vec3(0,1,G));float b=-1.;vec3 bv;vec3 vs[12];for(int i=0;i<12;i++){float s1=mod(float(i),2.)<1.?1.:-1.,s2=mod(floor(float(i)/2.),2.)<1.?1.:-1.;vec3 v=vec3(0,k.y*s1,k.z*s2);int j=i/4;if(j==1)v=v.yzx;if(j==2)v=v.zxy;vs[i]=v;float d=dot(n,v);if(d>b){b=d;bv=v;}}
 float m1=-1.,m2=-1.;for(int i=0;i<12;i++){float e=dot(bv,vs[i]);if(e>.3&&e<.6){float d=dot(n,normalize(vs[i]-bv));if(d>m1){m2=m1;m1=d;}else if(d>m2)m2=d;}}
 float pe=m1+.205;blk=smoothstep(.006,-.006,pe);float hx=1e3;if(pe>0.){hx=min(abs(pe),abs(m1));hx=min(hx,(m1-m2)*.62);}else hx=abs(pe);return hx;}
vec3 N(vec3 p){p-=vec3(0,1.,0);p.xy*=ro(.35);p.yz*=ro(-.62);return p;}
vec2 map(vec3 p){vec3 q=N(p);float d=length(q)-1.;if(d<.06){float b;float s=seam(normalize(q),b);d+=.022*smoothstep(.030,.0,s);}return vec2(d*.8,1);}
M mat(int i,vec3 p,vec3 n){M m=pm(i);vec3 q=normalize(N(p));float b;float s=seam(q,b);m.c=mix(vec3(.90,.90,.88),vec3(.018),b)*(.94+.08*ns(q*60.));m.c*=1.-.75*smoothstep(.016,.004,s);m.ro=.28;m.f=.05;return m;}`},
bike:{...OBJ,H:1.6,D:13,frame:[-175,-205,350,220],glsl:PLATE+`
vec3 Q(vec3 p){p.xz*=ro(.22);return p;}
float whl(vec3 p,float x,out float sp,out float hub){vec3 q=p-vec3(x,.62,0);float l=length(q.xy);float t=length(vec2(l-.56,q.z))-.055;float a=atan(q.y,q.x);float s=PI/8.;float an=mod(a+s*.5,s)-s*.5;sp=max(length(vec2(l*sin(an),q.z))-.007,l-.54);sp=min(sp,length(vec2(l-.50,q.z))-.022);hub=max(l-.05,abs(q.z)-.09);return t;}
vec2 map(vec3 w){vec3 p=Q(w);vec2 r;float sp,hb,s2,h2;float t=min(whl(p,-1.02,sp,hb),whl(p,1.02,s2,h2));r=vec2(t,1);r=U(r,vec2(min(min(sp,s2),min(hb,h2))*.8,2));
 vec3 R0=vec3(-1.02,.62,0),B=vec3(-.18,.56,0),S0=vec3(-.40,1.36,0),H0=vec3(.66,1.40,0),F0=vec3(1.02,.62,0);float f=min(cap(p,B,S0,.045,.045),min(cap(p,B,H0,.055,.055),cap(p,S0+vec3(.03,-.12,0),H0+vec3(0,-.06,0),.045,.045)));vec3 a=vec3(p.xy,abs(p.z));f=min(f,min(cap(a,R0+vec3(0,0,.08),B+vec3(0,0,.05),.028,.028),cap(a,R0+vec3(0,0,.08),S0+vec3(.03,-.14,.04),.026,.026)));f=min(f,cap(a,F0+vec3(0,0,.085),H0+vec3(.10,-.28,.06),.032,.034));f=min(f,cap(p,H0+vec3(.11,-.28,0),H0+vec3(-.04,.12,0),.06,.055));r=U(r,vec2(f,3));
 r=U(r,vec2(min(cap(p,S0,S0+vec3(-.06,.20,0),.028,.028),cap(p,H0+vec3(-.04,.10,0),H0+vec3(-.08,.36,0),.030,.030)),2));
 vec3 q=p-S0-vec3(-.08,.25,0);float sa=smin(ell(q-vec3(-.10,0,0),vec3(.20,.06,.16)),ell(q-vec3(.12,.0,0),vec3(.18,.045,.05)),.08);r=U(r,vec2(sa,4));
 vec3 hh=H0+vec3(-.08,.36,0);float hb2=cap(a,hh,hh+vec3(-.06,.06,.34),.025,.025);r=U(r,vec2(hb2,2));r=U(r,vec2(cap(a,hh+vec3(-.06,.06,.34),hh+vec3(-.26,.06,.42),.045,.045),4));
 vec3 c=p-B;float l=length(c.xy);r=U(r,vec2(max(abs(l-.15)-.028,abs(c.z-.07)-.012),2));r=U(r,vec2(min(cap(p,B+vec3(0,0,.1),B+vec3(.17,-.20,.12),.022,.022),cap(p,B+vec3(0,0,-.1),B+vec3(-.17,.20,-.12),.022,.022)),2));r=U(r,vec2(min(bx(p-B-vec3(.17,-.21,.20),vec3(.09,.022,.07),.015),bx(p-B-vec3(-.17,.21,-.20),vec3(.09,.022,.07),.015)),4));
 for(int k=0;k<2;k++){vec3 m=p-(k==0?R0:F0);float lm=length(m.xy);float g=max(max(abs(lm-.67)-.012,abs(m.z)-.065),-m.y+.10+(k==0?.0:-.1)*m.x);r=U(r,vec2(g,3));}return r;}
M mat(int i,vec3 w,vec3 n){M m=pm(i);if(i==1){m.c=vec3(.025);m.ro=.6;}if(i==2){m.c=vec3(.80,.82,.85);m.f=.75;m.ro=.16;}if(i==3){m.c=vec3(.80,.035,.03);m.ro=.10;m.f=.06;}if(i==4){m.c=vec3(.16,.07,.03);m.ro=.5;}return m;}`},
paint:{...OBJ,H:2,frame:[-130,-235,260,260],glsl:PLATE+`
vec3 C(vec3 p){p-=vec3(0,1.42,.06);p.yz*=ro(.13);return p;}
vec2 map(vec3 p){vec3 a=vec3(abs(p.x),p.yz);vec2 r=vec2(cap(a,vec3(.16,2.3,-.12),vec3(.78,.03,.28),.045,.05),1);r=U(r,vec2(cap(p,vec3(0,2.26,-.16),vec3(0,.03,-.85),.045,.05),1));r=U(r,vec2(bx(p-vec3(0,.80,.22),vec3(.86,.045,.11),.02),1));vec3 q=C(p);r=U(r,vec2(bx(q,vec3(.86,.60,.035),.015),2));
 vec3 b=p-vec3(.46,.92,.30);b.xy*=ro(1.25);r=U(r,vec2(cap(b,vec3(0,-.36,0),vec3(0,.22,0),.018,.028),3));r=U(r,vec2(ell(b-vec3(0,.31,0),vec3(.040,.10,.040)),4));r=U(r,vec2(cyl(p-vec3(-.45,.93,.28),.09,.085,.02),5));return r;}
M mat(int i,vec3 p,vec3 n){M m=pm(i);if(i==1){m.c=wood(p.yxz,OAK);m.ro=.4;}if(i==3){m.c=vec3(.80,.50,.15);m.ro=.3;}if(i==4){m.c=vec3(.85,.10,.06);}if(i==5){m.c=p.y>1.0?vec3(.05,.35,.85):vec3(.85,.87,.88);m.ro=.2;}
 if(i==2){vec3 q=C(p);m.c=vec3(.92,.91,.88);if(q.z>.0&&max(abs(q.x)/.80,abs(q.y)/.54)<1.){vec2 u=q.xy+.022*vec2(fb3(q*11.)-.5,fb3(q*11.+5.)-.5)*2.;m.c=mix(vec3(.45,.75,.95),vec3(.20,.50,.88),smoothstep(-.1,.5,u.y));if(length(u-vec2(.50,.28))<.15)m.c=vec3(1.,.78,.08);if(u.y<-.17+.07*sin(u.x*4.+.5))m.c=vec3(.22,.58,.12);
  if(abs(u.x+.28)<.21&&u.y>-.28&&u.y<.04)m.c=vec3(.95,.84,.60);if(u.y>.04&&u.y<.26&&abs(u.x+.28)<(.26-u.y)*1.3)m.c=vec3(.82,.12,.07);if(abs(u.x+.28)<.055&&u.y>-.28&&u.y<-.08)m.c=vec3(.40,.20,.07);if(length(u-vec2(.28,-.02))<.14)m.c=vec3(.12,.42,.10);if(abs(u.x-.28)<.028&&u.y<-.12&&u.y>-.32)m.c=vec3(.36,.19,.07);m.c*=.85+.28*ns(vec3(u*vec2(14.,60.),1.));}m.ro=.6;}return m;}`},
headphones:{...OBJ,H:1.8,frame:[-125,-215,250,235],glsl:PLATE+`
vec3 Q(vec3 p){p-=vec3(0,.98,0);p.xz*=ro(.42);return p;}
vec2 map(vec3 w){vec3 p=Q(w);vec3 a=vec3(abs(p.x),p.yz);float l=length(p.xy*vec2(1.06,1.));float b=length(max(abs(vec2(l-.90,p.z))-vec2(.018,.085),0.))-.028;b=max(b,-p.y+.02);vec2 r=vec2(b,1);float pd=length(max(abs(vec2(l-.845,p.z))-vec2(.03,.075),0.))-.035;pd=max(pd,.42-p.y);r=U(r,vec2(pd,2));
 r=U(r,vec2(cap(a,vec3(.86,.10,0),vec3(.90,-.22,0),.040,.040),3));vec3 q=a-vec3(.80,-.42,0);q.xy*=ro(-.06);float c=cyl(vec3(q.y,q.x-.10,q.z),.10,.36,.07);r=U(r,vec2(c,1));vec3 k=vec3(q.y,q.x+.10,q.z);float cu=length(vec2(length(k.xz)-.25,k.y))-.115;r=U(r,vec2(min(cu,cyl(k,.04,.26,.03)),2));r=U(r,vec2(length(vec2(length(q.yz)-.24,q.x-.20))-.018,3));return r;}
M mat(int i,vec3 p,vec3 n){M m=pm(i);if(i==1){m.c=vec3(.95,.42,.04);m.ro=.14;m.f=.06;}if(i==2){m.c=vec3(.045,.05,.07)*(.8+.4*ns(p*40.));m.ro=.6;}if(i==3){m.c=vec3(.85,.86,.88);m.f=.75;m.ro=.15;}return m;}`},
tv:{...OBJ,H:2,frame:[-145,-205,290,225],glsl:PLATE+`
vec2 map(vec3 p){vec3 q=p-vec3(0,1.10,0);vec2 r=vec2(bx(q,vec3(1.28,.76,.075),.04),1);r=U(r,vec2(bx(q-vec3(0,.01,.055),vec3(1.21,.69,.03),.01),2));r=U(r,vec2(bx(p-vec3(0,.25,-.03),vec3(.11,.22,.05),.03),3));r=U(r,vec2(bx(p-vec3(0,.04,.0),vec3(.58,.035,.28),.03),3));return r;}
M mat(int i,vec3 p,vec3 n){M m=pm(i);if(i==1){m.c=vec3(.02);m.ro=.2;m.f=.06;}if(i==3){m.c=vec3(.55,.57,.60);m.f=.6;m.ro=.25;}
 if(i==2){vec2 u=vec2(p.x,p.y-1.11);m.c=vec3(.02);m.ro=.06;m.f=.05;vec3 e=mix(vec3(.62,.86,1.),vec3(.16,.46,.95),smoothstep(-.1,.7,u.y));float n1=fb(vec3(u*vec2(2.,4.),3.));e=mix(e,vec3(1.),smoothstep(.55,.72,n1)*step(.15,u.y));float h1_=-.10+.12*sin(u.x*2.4+1.);if(u.y<h1_)e=vec3(.28,.66,.16)*(.8+.4*fb(vec3(u*8.,1.)));h1_=-.38+.10*sin(u.x*3.+4.);if(u.y<h1_)e=vec3(.14,.48,.10)*(.8+.4*fb(vec3(u*8.,5.)));
  vec2 b=u-vec2(.30,.18);float bl=length(b*vec2(1.,.88));if(bl<.25){float s=floor((atan(b.x,sqrt(max(0.,.07-b.x*b.x)))+2.)*3.);e=mod(s,2.)<1.?vec3(.95,.12,.08):vec3(1.,.80,.12);e*=.75+.5*smoothstep(.2,-.2,b.x-b.y);}if(abs(b.x)<.055&&abs(b.y+.37)<.042)e=vec3(.45,.22,.08);if(abs(abs(b.x)-.05-.10*(b.y+.33)*3.)<.006&&b.y<-.22&&b.y>-.33)e=vec3(.2);
  m.e=e*1.05;}return m;}`},
kite:{...OBJ,H:1.6,frame:[-130,-245,260,300],glsl:PLATE+`
vec3 Q(vec3 p){p-=vec3(.16,1.45,0);p.xy*=ro(-.42);p.xz*=ro(.30);return p;}
vec2 map(vec3 w){vec3 p=Q(w);float y=p.y;float hw=y>0.?(.88-y)*.80:(1.02+y)*.69;vec3 q=p;q.z+=.10*p.x*p.x*2.-.05*y*y;float d=max((abs(p.x)-max(hw,-.2))*.72,abs(q.z)-.014);vec2 r=vec2(d*.75-.006,1);r=U(r,vec2(min(cap(p,vec3(0,.90,-.02),vec3(0,-1.04,.06),.022,.022),1e3),2));
 float t1=1e3;vec3 a0=vec3(0,-1.02,.04);for(int k=0;k<8;k++){float f=float(k)+1.;vec3 b0=vec3(-.085*f+.10*sin(f*1.25),-1.02-f*.115,.05*cos(f*1.3));t1=min(t1,cap(p,a0,b0,.013,.013));if(k==1||k==3||k==5||k==7){vec3 z=p-b0;z.xy*=ro(.5*sin(f));vec3 za=vec3(abs(z.x),z.yz);r=U(r,vec2(ell(za-vec3(.085,0,0),vec3(.095,.060,.03))*.8,4.+float(k/2)));}a0=b0;}r=U(r,vec2(t1,3));return r;}
M mat(int i,vec3 w,vec3 n){vec3 p=Q(w);M m=pm(i);m.ro=.5;if(i==1){bool a=p.x>0.,b=p.y>0.;m.c=a==b?vec3(.88,.06,.05):vec3(1.,.72,.06);if(a&&!b)m.c=vec3(.05,.36,.85);if(!a&&!b)m.c=vec3(.10,.58,.20);m.c*=.92+.12*ns(p*vec3(60,60,10));m.sss=.2;}if(i==2)m.c=vec3(.45,.24,.09);if(i==3)m.c=vec3(.9);if(i>=4)m.c=i==4?vec3(.95,.2,.4):i==5?vec3(.1,.45,.9):i==6?vec3(1.,.7,.08):vec3(.15,.6,.25);return m;}`},
house:{...OBJ,H:2.6,frame:[-150,-240,300,265],glsl:PLATE+`
vec3 Q(vec3 p){p.xz*=ro(.45);return p;}
vec2 map(vec3 w){vec3 p=Q(w);float y=p.y;float g=(y-1.18)+abs(p.x)*.82-.74;float b=max(bx(p-vec3(0,.95,0),vec3(.84,.95,.68),.01),g*.77);vec2 r=vec2(b,1);float rf=abs((y-1.22)+abs(p.x)*.82-.76)*.77-.05;rf=max(rf,max(abs(p.x)-1.06,abs(p.z)-.86));r=U(r,vec2(rf+.012*abs(sin(y*26.))*step(0.,y),2));
 r=U(r,vec2(bx(p-vec3(-.36,1.82,-.22),vec3(.12,.36,.12),.01),3));r=U(r,vec2(bx(p-vec3(-.28,.46,.68),vec3(.22,.46,.035),.02),4));r=U(r,vec2(length(p-vec3(-.14,.46,.74))-.03,6));
 vec3 q=p-vec3(.38,.78,.68);r=U(r,vec2(bx(q,vec3(.23,.23,.03),.01),5));r=U(r,vec2(max(bx(q,vec3(.27,.27,.05),.01),-bx(q,vec3(.21,.21,.2),.0)),7));r=U(r,vec2(min(bx(q,vec3(.016,.23,.045),.005),bx(q,vec3(.23,.016,.045),.005)),7));q=p-vec3(0,1.50,.68);r=U(r,vec2(length(q.xy)>.0?cyl(q.xzy,.04,.15,.01):1e3,5));r=U(r,vec2(length(vec2(length(q.xy)-.16,q.z-.02))-.03,7));q=p-vec3(.85,.80,0);r=U(r,vec2(bx(q,vec3(.03,.23,.26),.01),5));r=U(r,vec2(max(bx(q,vec3(.05,.27,.30),.01),-bx(q,vec3(.2,.21,.24),.0)),7));
 r=U(r,vec2(bx(p-vec3(-.28,.04,.86),vec3(.30,.04,.18),.02),3));float bu=min(length(p-vec3(.28,.13,.86))-.19,min(length(p-vec3(.56,.15,.84))-.21,length(p-vec3(.80,.11,.80))-.16))+.06*(fb(p*9.)-.5);r=U(r,vec2(bu*.7,8));return r;}
M mat(int i,vec3 w,vec3 n){vec3 p=Q(w);M m=pm(i);m.ro=.7;if(i==1)m.c=vec3(.95,.82,.56)*(.92+.1*ns(p*30.))*(1.-.18*smoothstep(.06,.0,abs(fract(p.y*7.)-.5)));if(i==2){m.c=vec3(.66,.12,.05)*(.75+.5*h1(vec3(floor(p.y*8.3),floor(p.z*7.),1.)));}if(i==3)m.c=vec3(.55,.26,.18)*(.8+.4*ns(p*20.));if(i==4){m.c=vec3(.08,.36,.50);m.ro=.3;}if(i==5){m.c=vec3(.30,.48,.60);m.ro=.05;m.f=.10;m.e=vec3(.55,.40,.16)*.5;}if(i==6){m.c=vec3(.95,.68,.2);m.f=.6;m.ro=.2;}if(i==7)m.c=vec3(.92);if(i==8)m.c=mix(vec3(.05,.22,.02),vec3(.20,.45,.05),fb(p*8.));return m;}`},

/* ---------- погода: один и тот же парк; v: 0 солнечно, 1 дождь, 2 ветер, 3 холод ---------- */
park:{...OUT,sky:SKYF("6.4,2.6"),H:2.8,frame:[-600,-600,1200,760],sun:[-.5,.8,.6],glsl:NAT+`
#define HB .1
${HILLS}
#define SNOW (V0>2.5)
float bend(float y){return V0>1.5&&V0<2.5?.16*y*y*.55:0.;}
vec2 map(vec3 p){float sn=SNOW?.10*fb3(p*1.4):0.;float path=abs(p.x-.2-1.1*sin(p.z*.22))-1.0-.12*ns(vec3(p.xz*1.5,2.));bool pa=p.z>-16.&&path<0.&&!SNOW;vec2 r=vec2((p.y-hill(p.xz)-sn+(pa?.05:0.))*.5,SNOW?12.:pa?2.:1.);
 for(int k=0;k<3;k++){vec3 c=k==0?vec3(-5.,0,-2.6):k==1?vec3(5.4,0,-3.4):vec3(-3.4,0,-9.);vec3 q=p-c;if(dot(q.xz,q.xz)<14.){q.x-=bend(max(q.y,0.));float t1;float t=tree(q,k==2?1.3:1.5,float(k)*2.+1.,t1);r=U(r,vec2(t*(V0>1.5&&V0<2.5?.8:1.),4));r=U(r,vec2(t1,5));}else r.x=min(r.x,max(.3,length(q.xz)-3.6));}
 if(p.z<-13.&&p.z>-32.){vec3 w=p;float id=floor(w.x/3.2);w.x=mod(w.x,3.2)-1.6;float z0=-20.+6.*h1(vec3(id,2,3));vec3 q=w-vec3(.5*h1(vec3(id,5,1)),hill(vec2(id*3.2+1.6,z0)),z0);q.x-=bend(max(q.y,0.));float t1;float t=tree(q,1.3,id,t1);r=U(r,vec2(t*.6,SNOW?4.:9.));r=U(r,vec2(t1*.6,5));}else if(p.z>-13.)r.x=min(r.x,p.z+13.4);
 vec3 b=p-vec3(3.0,0.,-.9);float bn=min(bx(b-vec3(0,.52,0),vec3(.95,.05,.26),.03),bx(b-vec3(0,.95,-.28),vec3(.95,.20,.04),.03));r=U(r,vec2(bn,20));r=U(r,vec2(min(bx(vec3(abs(b.x)-.75,b.y-.27,b.z),vec3(.05,.27,.22),.02),bx(vec3(abs(b.x)-.75,b.y-.7,b.z+.31),vec3(.05,.45,.03),.02)),21));if(SNOW)r=U(r,vec2(bx(b-vec3(0,.62,.02),vec3(.93,.07,.25),.06),12));
 if(V0<.5){r=U(r,vec2(min(flo(p,vec3(-2.4,.2,.5)),min(flo(p,vec3(-3.0,.2,1.1)),flo(p,vec3(4.4,.2,.9)))),7));r=U(r,vec2(min(flo(p,vec3(-2.0,.2,1.)),flo(p,vec3(4.9,.2,.5))),8));}return r;}
M mat(int i,vec3 p,vec3 n){M m=base(i>=20||i==12?1:i,p,n);if(i==2){m.c=vec3(.55,.40,.25)*(.8+.35*fb3(p*6.));if(V0>.5&&V0<1.5){m.c*=.55;float pu=smoothstep(.52,.58,fb3(vec3(p.xz*.9,3.)));if(pu>.5){m.c=vec3(.10,.13,.16);m.ro=.04;m.f=.12;}}}
 if(i==12||(SNOW&&(i==4||i==9||i==5)&&n.y>(i==5?.6:-.05)+.35*(fb3(p*5.)-.5))){m.c=vec3(.86,.90,.96)*(.94+.08*ns(p*22.));m.ro=.7;m.sss=.1;}else if(SNOW&&i==4)m.c=vec3(.05,.13,.06);
 if(i==20){m.c=wood(p,OAK);m.ro=.4;}if(i==21){m.c=vec3(.05,.06,.07);m.ro=.3;}if(V0>1.5&&V0<2.5&&(i==4||i==9))m.c=mix(m.c,vec3(.62,.40,.05),.45*fb3(p*2.));return m;}`+FOG("1.02,1.16,1.34",".0135")},
beach:{...OUT,sky:SKYF("2.1,9.4"),H:2.8,frame:[-600,-600,1200,760],sunc:[4.1,3.6,2.8],exp:.60,glsl:NAT+`
float sh(vec2 q){return smoothstep(-4.5,-7.,q.y+.5*sin(q.x*.5)+.3*sin(q.x*1.3));}
float sand(vec2 q){return mix(.10*fb3(vec3(q*1.1,1.))+.03*sin(q.y*9.+2.*ns(vec3(q*1.4,3.))),-.9,sh(q));}
vec2 map(vec3 p){vec2 r=vec2((p.y-sand(p.xz))*.55,2);float w=p.y+.16+.05*sin(p.z*1.9+.7*sin(p.x*.6))+.02*sin(p.x*3.+p.z*4.);if(p.z<-3.)r=U(r,vec2(w*.7,6));else r.x=min(r.x,p.z+3.4);
 vec3 u=p-vec3(3.7,0,-1.2);vec3 v=u;v.xy*=ro(.16);r=U(r,vec2(cap(v,vec3(0,-.1,0),vec3(0,3.35,0),.05,.05),21));vec3 c=v-vec3(0,1.7,0);float l=length(c);float a=atan(c.z,c.x);float d=max(abs(length(c*vec3(1.,1.15,1.))-1.98)-.025,1.25-c.y+.06*abs(sin(a*4.)));r=U(r,vec2(d*.7,20));
 vec3 t=p-vec3(3.5,.14,.6);t.xz*=ro(.12);r=U(r,vec2(bx(t,vec3(.62,.045+.02*sin(p.x*7.),1.0),.03)*.8,22));vec3 b=p-vec3(-3.4,.48,.2);r=U(r,vec2(length(b)-.48,23));
 for(int k=0;k<3;k++){float z=float(k);vec3 q=p-vec3(-4.9+z*.55,.14,1.-z*.3);r=U(r,vec2(ell(q,vec3(.15,.09,.12)),3));}return r;}
M mat(int i,vec3 p,vec3 n){M m=base(i>=20?1:i,p,n);m.sss=0.;if(i==2){m.c=vec3(.90,.68,.38)*(.85+.25*ns(p*40.))*(.92+.16*fb3(p*2.));m.c*=1.-.35*smoothstep(-3.2,-4.6,p.z+.4*sin(p.x*.5));}if(i==6){m.c=mix(vec3(.05,.50,.55),vec3(.012,.16,.36),smoothstep(-5.,-22.,p.z));float f=smoothstep(.045,.0,abs(fract(p.z*.30+.12*sin(p.x*.9)+.1*ns(p*2.))-.5)-.02)*step(-13.,p.z);m.c=mix(m.c,vec3(.95),f*.8);m.ro=.10;m.f=.04;}
 if(i==20){vec3 v=p-vec3(3.7,0,-1.2);v.xy*=ro(.16);float a=atan(v.z,v.x);m.c=fract(a*4./PI)<.5?vec3(.88,.07,.05):vec3(.95,.93,.88);m.sss=.2;m.ro=.7;}if(i==21){m.c=vec3(.9);m.ro=.3;}if(i==22){m.c=fract(p.z*2.2)<.5?vec3(.08,.42,.75):vec3(.95,.95,.9);m.ro=.9;}
 if(i==23){vec3 b=p-vec3(-3.4,.48,.2);b.xy*=ro(.6);b.yz*=ro(.5);float s=floor((atan(b.z,b.x)/PI+1.)*3.);m.c=mod(s,3.)<1.?vec3(.90,.07,.05):mod(s,3.)<2.?vec3(1.,.76,.06):vec3(.05,.33,.82);if(abs(b.y)>.43)m.c=vec3(.95);m.ro=.2;m.f=.05;}return m;}`+FOG("1.02,1.16,1.34",".010")},

/* ---------- зал кафе: стойка, полка, стена ---------- */
cafe:{H:2.2,D:14,frame:[-600,-520,1200,760],solid:1,sunr:.2,sun:[-.45,.8,.85],sunc:[2.5,2.3,1.95],bounces:5,tmax:30,exp:.64,glsl:CLOTH+`
vec2 map(vec3 p){vec2 r=vec2(p.y+1.,3);r=U(r,vec2(p.z+4.2,1));r=U(r,vec2(bx(p-vec3(0,.3,-4.14),vec3(20,1.3,.07),.02)+.02*smoothstep(.06,.02,abs(fract(p.x*.9)-.5)),2));r=U(r,vec2(bx(p-vec3(0,1.66,-4.1),vec3(20,.06,.14),.02),4));
 r=U(r,vec2(bx(p-vec3(0,-.10,.35),vec3(20,.10,1.15),.05),5));r=U(r,vec2(bx(p-vec3(0,-1.6,.3),vec3(20,1.45,.95),.02),6));
 for(int k=0;k<2;k++){float s=k==0?-1.:1.;vec3 q=p-vec3(s*4.55,3.15,-3.85);r=U(r,vec2(bx(q,vec3(1.25,.06,.32),.02),4));for(int j=0;j<4;j++){float z=float(j);vec3 c=q-vec3(-.85+z*.56,.06,.0);float l=length(c.xz);float ja=max(l-.19,abs(c.y-.26)-.26)-.02;if(j==1||j==3){ja=max(abs(l-.15-.03*smoothstep(.0,.3,c.y))-.02,abs(c.y-.16)-.16)-.01;}r=U(r,vec2(ja*.8,10.+z));}
  vec3 la=p-vec3(s*2.35,4.75,-1.8);float L1=length(la.xz);r=U(r,vec2(cap(la,vec3(0,.2,0),vec3(0,4.,0),.015,.015),7));float cn=max(abs(L1-.16-.42*clamp((.30-la.y)/.5,0.,1.))-.02,abs(la.y-.05)-.25);r=U(r,vec2(cn*.6,8));r=U(r,vec2(length(la-vec3(0,-.12,0))-.14,9));}
 vec3 m=p-vec3(0,3.55,-4.12);r=U(r,vec2(bx(m,vec3(1.75,1.0,.07),.03),4));r=U(r,vec2(bx(m-vec3(0,0,.05),vec3(1.62,.87,.05),.01),14));return r;}
M mat(int i,vec3 p,vec3 n){M m;m.ro=.7;m.f=.03;m.sss=0.;m.e=vec3(0);m.c=vec3(.8);if(i==1){float s=step(.5,fract(p.x*.55));m.c=mix(vec3(.96,.82,.58),vec3(.94,.74,.46),s)*(.96+.06*ns(p*20.));}if(i==2){m.c=vec3(.42,.66,.62)*(1.-.45*smoothstep(.03,.0,abs(fract(p.x*.9)-.5)));m.ro=.5;}if(i==3)m.c=vec3(.35,.2,.1);if(i==4){m.c=wood(p,OAK);m.ro=.4;}if(i==5){m.c=wood(p*vec3(.6,1.,1.),vec3(.52,.28,.11),vec3(.80,.52,.25))*1.08;m.ro=.22;m.f=.05;}if(i==6)m.c=vec3(.82,.28,.18);
 if(i==7)m.c=vec3(.05);if(i==8){m.c=vec3(.80,.16,.08);m.ro=.25;m.f=.05;}if(i==9)m.e=vec3(6.,4.4,2.4);if(i==10)m.c=vec3(.85,.35,.15);if(i==11)m.c=vec3(.20,.50,.75);if(i==12)m.c=vec3(.95,.80,.35);if(i==13)m.c=vec3(.92,.92,.90);if(i>=10&&i<=13){m.ro=.15;m.f=.06;}if(i==14){m.c=vec3(.035,.055,.045)*(.85+.4*fb3(p*3.));m.ro=.8;}return m;}`},
/* кабинет сыщика: стол и пробковая доска */
office:{H:2.2,D:14,frame:[-600,-520,1200,760],solid:1,sunr:.2,sun:[-.45,.8,.85],sunc:[2.4,2.2,1.9],bounces:4,tmax:30,exp:.64,glsl:CLOTH+`
vec2 map(vec3 p){vec2 r=vec2(p.y+3.,3);r=U(r,vec2(p.z+3.2,1));vec3 m=p-vec3(0,2.35,-3.1);r=U(r,vec2(max(bx(m,vec3(6.6,2.75,.12),.03),-bx(m-vec3(0,0,.1),vec3(6.4,2.55,.14),.0)),4));r=U(r,vec2(bx(m,vec3(6.5,2.65,.06),.01),2));r=U(r,vec2(bx(p-vec3(0,-.10,.2),vec3(20,.10,9.),.05),5));return r;}
M mat(int i,vec3 p,vec3 n){M m;m.ro=.8;m.f=.02;m.sss=0.;m.e=vec3(0);m.c=vec3(.30,.48,.52);if(i==2){float s=fb(p*9.);m.c=mix(vec3(.60,.38,.18),vec3(.82,.60,.34),s)*(.75+.45*ns(p*34.));}if(i==4){m.c=wood(p,OAK);m.ro=.4;}if(i==5){m.c=wood(p*vec3(.6,1.,1.),vec3(.42,.20,.07),vec3(.70,.42,.18));m.ro=.22;m.f=.05;}return m;}`}
});
ITEMS.parkrain={...ITEMS.park,sunc:[.45,.48,.52],sunr:.4,exp:.74,sat:1.02,sky:`vec3 sky(vec3 d){vec2 u=d.xy/max(.2,-d.z);float n=fb(vec3(u*vec2(3.,7.),2.));vec3 c=mix(vec3(.50,.55,.62),vec3(.86,.91,.98),n)*mix(1.,.72,clamp(u.y*1.6,0.,1.));return d.y<0.?(d.z<-.9?vec3(.60,.66,.72):vec3(.2,.24,.18)):c*1.05;}`};
ITEMS.parkrain.glsl=ITEMS.park.glsl.replace(/vec3\(1.02,1.16,1.34\)/,"vec3(.62,.68,.75)");
ITEMS.parkwind={...ITEMS.park,sunc:[2.6,2.5,2.3],sky:SKYF("9.7,0.3").replace(/smoothstep\(.50,.72,n\)/,"smoothstep(.34,.60,n)").replace("vec2(5.2,9.5)","vec2(3.2,10.5)")};
ITEMS.parksnow={...ITEMS.park,sunc:[1.9,1.85,1.8],exp:.72,sat:1.05,sky:`vec3 sky(vec3 d){vec2 u=d.xy/max(.2,-d.z);float n=fb(vec3(u*vec2(3.,7.),2.));vec3 c=mix(vec3(.62,.74,.92),vec3(1.,1.06,1.14),n);return d.y<0.?vec3(.8,.88,1.):c*1.15;}`};
