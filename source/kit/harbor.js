// A hand-drawn 12 second editorial loop, 960 by 540. Time is in seconds.
// Original artwork for FrameInk. No fonts, photos, audio, or remote inputs.
function harbor(canvas, seconds) {
  const g=canvas.getContext('2d')
  const {sin,cos,PI}=Math
  const T=seconds*2*PI/12
  let random=317721
  function rand(){random=(Math.imul(random,1664525)+1013904223)>>>0;return random/4294967296}
  function path(d,c) {g.fillStyle=c;g.fill(new Path2D(d))}
  function line(d,c,w=1) {g.lineWidth=w;g.strokeStyle=c;g.stroke(new Path2D(d))}
  function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
  function circle(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,2*PI);g.fill()}
  function gradient(top,bottom,...colors){
    const gr=g.createLinearGradient(0,top,0,bottom)
    colors.forEach((v,i)=>gr.addColorStop(i/(colors.length-1),v))
    return gr
  }
  g.save()
  g.scale(canvas.width/960,canvas.height/540)
  g.lineCap='round'
  const gold='#ffe394', milk='#fff1c6', coral='#ef7549', red='#ba493d',navy='#142d45',ink='#10253d'
  rect(0,0,960,325,gradient(0,325,'#446a91','#b399a4','#fdac7c','#ffcc81'))
  for(let i=0;i<36;i++) {
    const y=22+rand()*220
    const x=rand()*1000-60+11*sin(T+2*y)
    const w=12+rand()*170
    g.globalAlpha=.1+rand()*.18
    path('M'+x+' '+y+'q'+(w*.53)+' -9 '+w+' 0l-23 2h-'+(w*.7)+'Z',milk)
  }
  g.globalAlpha=1
  const sx=620+7*sin(T),sy=190-4*cos(T)
  const haze=g.createRadialGradient(sx,sy,15,sx,sy,213)
  haze.addColorStop(0,'#fffcbc90');haze.addColorStop(1,'#ffbf7200')
  circle(sx,sy,213,haze)
  circle(sx,sy,69,'#fff2bc')
  path('M-5 174 51 186 109 208 167 197 254 212 289 220 338 216 392 228 449 252 510 250 563 258 658 240 716 220 747 222 782 209 842 217 970 175V328H-5Z','#bb7774')
  path('M-3 216 64 224 138 234 223 207 296 205 367 226 412 254 468 259 534 289 610 278 716 245 838 241 968 224V330H-3Z','#996475')
  path('M-1 270 38 226 83 229 154 263 251 277 345 257 432 262 526 298 590 306 705 293 806 234 877 233 970 197V330H-1Z','#765a72')
  function house(x,y,w,h,light) {
    rect(x,y,w,h,light?'#db886a':'#af6962')
    rect(x+w*.65,y,w*.35,h,'#6c5060')
    path('M'+(x-2)+' '+y+'l'+(w*.28)+' -7h'+(w*.6)+'l'+(w*.25)+' 7Z','#583e52')
    for(let u=4;u<w*.55;u+=6)rect(x+u,y+4,2.5,4,rand()>.3?gold:'#694751')
  }
  for(let i=0;i<38;i++){
    const x=345+i*17
    const h=11+rand()*21
    const y=302-h/2-40*Math.pow((x-510)/475,2)
    house(x,y,14+rand()*20,50,rand()>.55)
  }
  path('M673 315Q776 278 810 276T970 218V331H670Z','#39435e')
  rect(0,317,960,225,gradient(317,540,'#d59570','#928598','#476482','#203f61'))
  for(let i=0;i<220;i++){
    const y=318+Math.pow(rand(),1.4)*222
    const x=rand()*1040-45
    const w=rand()*(30+(y-318)*.42)+2
    const d=sin(T*(i%4+1)+y)*7
    g.globalAlpha=.2+rand()*.42
    rect(x+d,y,w,.35+(y-318)/150,rand()>.5?'#ffc88b':'#203c61')
  }
  for(let i=0;i<110;i++){
    const t=rand(),x=sx+(rand()-.5)*(65+t*132)+21*sin(T*3+31*t)
    const y=318+205*t+2*sin(4*T+i)
    g.globalAlpha=.34+.45*Math.abs(sin(3*T+i))
    rect(x,y,5+32*rand(),1.2+t*1.2,i%4?gold:milk)
  }
  g.globalAlpha=1
  path('M0 158 52 185 75 227 98 236 128 260 185 265 237 302 361 326 397 342H0Z','#39415d')
  rect(0,304,333,43,navy)
  path('M0 306H345L375 327 396 351 245 363 0 381Z',ink)
  for(let i=0;i<65;i++){
    const x=rand()*370,y=330+rand()*40,r=4+rand()*13
    circle(x,y,r,rand()>.58?navy:ink)
  }
  // Lantern house and tower
  rect(87,263,128,46,'#e5a77d')
  rect(90,265,48,44,'#965362')
  path('M75 264 115 236H201L226 264Z',red)
  path('M75 264 115 236 146 264Z','#743c4e')
  for (const x of [103,148,171]){rect(x,274,12,20,navy);rect(x+1,275,8,12,gold)}
  path('M207 302 224 112H259L279 302Z',milk)
  path('M207 302 224 112H246L243 302Z','#b56e67')
  path('M215 214 218 173H266L270 214Z',coral)
  path('M215 214 218 173H245L244 214Z',red)
  rect(204,296,80,11,red);rect(208,305,73,7,navy)
  for(const y of [136,182,230]){rect(248,y,8,15,navy);rect(250,y+1,2,11,gold)}
  rect(210,105,64,11,navy);rect(220,72,43,32,'#643e50')
  rect(226,75,33,26,gold)
  for(const x of [222,236,251,261])rect(x,73,3,30,navy)
  path('M212 73 242 53 272 73Z',red)
  rect(241,40,2,16,ink);circle(242,50,4,navy)
  line('M211 104V94H273V104M224 94V104M241 94V104M258 94V104',navy,2)
  g.globalAlpha=.12+.5*Math.max(0,cos(T*2))**12
  path('M239 86 789 24 867 149Z','#ffea9b')
  g.globalAlpha=1
  circle(243,85,5+3*cos(2*T),milk)
  // The hull follows the swell. Sails, mast and wakes move in the hull's own frame.
  function boat(x,y,size,angle){
    g.save();g.translate(x,y);g.scale(size,size);g.rotate(angle)
    path('M-62 1Q-7 7 63-4L47 13H-43Z',ink)
    line('M-59 1Q-1 7 61-3',gold,3)
    rect(-7,-13,36,12,red);rect(-11,-15,43,4,milk)
    for(const i of [0,13,24])rect(i,-10,4,5,navy)
    line('M-7 1V-118M-48-1 -7-111 49-8',navy,2)
    path('M-11-108L-51-8 -11-13Z','#ffbd83')
    path('M-3-103 Q30-62 47-20 L-3-22Z',milk)
    path('M-3-103 Q18-52 22-24 L-2-23Z','#f4bf8d')
    path('M-6-117l-21 4 21 5Z',coral)
    g.restore()
  }
  boat(822+16*cos(T),353+1.4*sin(T*5),.44,.04*cos(3*T))
  const bx=501+115*sin(T-1.45),by=416+4*sin(3*T)
  for(let i=0;i<17;i++)rect(bx-49+rand()*65+4*sin(T*3+i),by+16+i*2.5,12+rand()*31,1.5,'#273e5ca4')
  boat(bx,by,1.03,.034*sin(T*4))
  for(let i=0;i<8;i++) {
    const x=747+90*sin(T+i*.36)+i*9,y=110+23*sin(T*2+i*.8)+i*6
    const wing=6*cos(T*(5+i%2)+i)
    line('M'+x+' '+y+'q6 '+(wing-4)+' 11 2q6 '+(wing-5)+' 13 -3','#342f44',2)
  }
  path('M795 540 839 509 862 515 895 493 929 498 960 468V540Z',ink)
  path('M0 435Q46 472 104 474L152 492 198 495 222 511 302 540H0Z',navy)
  for(let i=0;i<25;i++) {
    const x=rand()*121,h=26+rand()*83
    line('M'+x+' 504q-8 -34 '+(17+4*sin(T+2*i))+' -'+h,ink,2.5)
  }
  g.restore()
}
