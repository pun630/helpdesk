const swatch={x:'#172d46',n:'#2a4770',b:'#498cd9',c:'#83dcff',t:'#39a69e',m:'#78ebbc',
  g:'#91c864',y:'#ffcc57',h:'#ffebad',r:'#f36b42',p:'#ffad9b',l:'#938ae4',v:'#c5bbff',
  d:'#738297',a:'#d0dce8',k:'#b06e4c',u:'#ebb07e',o:'#ffdab2',w:'#fff8e4'};
const sprite={
 logo:[
 '.......xxxxxx.......',
 '.....xxwwwwwwxx.....',
 '....xwxxxxxxxxwx....',
 '...xwx........xwx...',
 '..xwx..........xwx..',
 '..xx..xxxxxxxx..xx..',
 '.xxx.xwwwwwwwwx.xxx.',
 'xyyxxwwwwwwwwwwxxyyx',
 'xhryxwwwxwwxwwwxyryx',
 'xhryxwwwxwwxwwwxyryx',
 'xhryxwwwwwwwwwwxyryx',
 'xyyxxaawwwwwwaaxxryx',
 '.xx..xxxxxxxxxx..xx.',
 '................x...',
 '..........xxxxxx....',
 '..........xxx.......'],
 net:[
 '................',
 '.....xxxxxx.....',
 '...xxccccccxx...',
 '..xccbbbbbbccx..',
 '.xcbbxxxxxxbbcx.',
 '..xxx......xxx..',
 '.....xxxxxx.....',
 '....xccbbccx....',
 '...xbbxxxxbbx...',
 '....xx....xx....',
 '......xxxx......',
 '.....xccccx.....',
 '......xbbx......',
 '.......xx.......',
 '................',
 '................'],
 pc:[
 '................',
 '..xxxxxxxxxxxx..',
 '..xaaaaaaaaaax..',
 '..xaxxxxxxxxax..',
 '..xaxwccccbxax..',
 '..xaxcccccbbax..',
 '..xaxccccbbxax..',
 '..xaxcccbbbxax..',
 '..xaxxxxxxxxax..',
 '..xddddddddddx..',
 '.xaaaaaddaaaaax.',
 'xwwwawwwwwwawwwx',
 'xddddddddddddddx',
 '.xxxxxxxxxxxxxx.',
 '................',
 '................'],
 folder:[
 '................',
 '................',
 '..xxxxx.........',
 '.xhhhhhx.......',
 '.xyyyyyyxxxxxx..',
 '.xyyyyyyyyyyyx..',
 '.xyxxxxxxxxxxxxx',
 '.xxhwwwwwwwwwhhx',
 '.xxhyyyyyyyyyyyx',
 '.xxyyyyyyyyyyyx.',
 '.xryyyyyyyyyyyx.',
 '.xyyyyyyyyyyyx..',
 '.xrrrrrrrrrrrx..',
 '..xxxxxxxxxxx...',
 '................',
 '................'],
 letter:[
 '................',
 '................',
 '................',
 '.xxxxxxxxxxxxxx.',
 'xppwwwwwwwwwwppx',
 'xwrrwwwwwwwwrrwx',
 'xwwxrrwwwwrrxwwx',
 'xwwwxxrrrrxxwwwx',
 'xwwwwwxxxxwwwwwx',
 'xwwwppwwwwppwwwx',
 'xwppwwwwwwwwppwx',
 'xppwwwwwwwwwwppx',
 '.xxxxxxxxxxxxxx.',
 '................',
 '................',
 '................'],
 screen:[
 '................',
 '.xxxxxxxxxxxxxx.',
 'xwwwwwwwwwwwwwwx',
 'xwxxxxxxxxxxxxwx',
 'xwxvvwwwvvvllxwx',
 'xwxvwwvvvvlllxwx',
 'xwxvwvvvvllllxwx',
 'xwxvvvvvlllllxwx',
 'xwxxxxxxxxxxxxwx',
 'xaawwwwwwwwwmax',
 '.xxxxxxxxxxxxxx.',
 '......xadx......',
 '....xxwaadxx....',
 '...xwwwwaaaax...',
 '....xxxxxxxx....',
 '................'],
 key:[
 '................',
 '..........xxxx..',
 '.........xyyyyx.',
 '........xyyhrxyx',
 '.......xyyhxxhyx',
 '.......xyyhhyyxx',
 '......xyyyyyrxx.',
 '.....xyyxrrxx...',
 '....xyyx.xx.....',
 '...xyyx.........',
 '..xyhyxx........',
 '.xyyyryx........',
 '.xyyxxx.........',
 '..xx............',
 '................',
 '................'],
 print:[
 '....xxxxxxxx....',
 '...xwwwwwwwwx...',
 '...xwwwaaawwx...',
 '...xwwwwwwwwx...',
 '.xxxxxxxxxxxxxx.',
 'xmmmmmmmmmmmmmmx',
 'xmtttttttttxxmtx',
 'xmtttttttttttttx',
 'xtxxxxxxxxxxxxtx',
 'xtxwwwwwwwwwwxtx',
 '.xxwaaaaaaaawxx.',
 '..xwwwwwwwwwwx..',
 '..xwaaaaaawwwx..',
 '..xwwwwwwwwwwx..',
 '...xxxxxxxxxx...',
 '................'],
 app:[
 '................',
 '....xxxxxx......',
 '...xmmmmmmxxx...',
 '..xmtxxxxxtmmx..',
 '..xxxwwwwxxxxxx.',
 '..xwxxxxxxwwwwx.',
 '..xxmwmmmmxxxwx.',
 '..xmxmmmmmmmxwx.',
 '..xmxmmmmmttxwx.',
 '..xmxmmmmtttxwx.',
 '..xmxmmtttttxx..',
 '..xmxmtttttxx...',
 '...xxttttxx.....',
 '.....xxxx.......',
 '................',
 '................']
};
function createRiversideScene(canvas) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let room=false, tabletop, fringe;
  let W,H,water,rail,station,sunX,sunY,small,night=false,seed=510,ctx;
  let sky, town, bank, near, vehicle, lastScene, fade=0, cloudsheet, blend;
  let stars=[], glints=[], ripples=[], visible=true, still=reduced.matches;
  let clock=0, last=0, frame=0, dx=0, aim=0;
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const int=(a,b)=>a+Math.floor((b-a+1)*rand());
  const choose=items=>items[int(0,items.length-1)];
  const color=(day,dark)=>night ? dark : day;
  const output=canvas.getContext('2d',{alpha:false});
  function layer(w=W,h=H) {
    const el=document.createElement('canvas');
    el.width=w; el.height=h;
    ctx=el.getContext('2d');
    ctx.imageSmoothingEnabled=false;
    return el;
  }
  function r(x,y,w,h,fill) {
    ctx.fillStyle=fill; ctx.fillRect(Math.floor(x), Math.floor(y),w,h);
  }
  function p(x,y,c) {r(x,y,1,1,c)}
  function ellipse(x,y,a,b,c){
    for(let i=-b;i<=b;i++){
      const v=Math.round(a*Math.sqrt(Math.max(0,1-(i*i)/(b*b))));
      r(x-v,y+i,2*v+1,1,c);
    }
  }
  function line(x,y,endX,endY,c){
    const n=Math.max(Math.abs(endX-x),Math.abs(endY-y),1);
    for(let i=0;i<=n;i++)p(Math.round(x+(endX-x)*i/n),Math.round(y+(endY-y)*i/n),c);
  }
  function wire(x,y,x2,y2,d,c){
    for(let i=x;i<=x2;i++) {
      const t=(i-x)/(x2-x);
      p(i,Math.round(y+(y2-y)*t+4*d*t*(1-t)),c);
    }
  }
  function skyGradient(){
    let stops=night ? [[0,'#111a41'],[.34,'#283873'],[.64,'#605699'],[.86,'#c07494'],[1,'#ffa372']]
      : [[0,'#76c9f3'],[.29,'#99dcfc'],[.61,'#beeafd'],[.85,'#ffe4c3'],[1,'#ffd6a2']];
    const gradient=ctx.createLinearGradient(0,0,0,water);
    stops.forEach(([stop,c])=>gradient.addColorStop(stop,c));
    r(0,0,W,H,gradient);
    if(night) {
      for(let i=0;i<W*.19;i++) {
        const x=int(0,W),y=int(0,water-30);
        if(x<W*.37 && y<water-20)continue;
        p(x,y,choose(['#a8a9eb','#fff2d9','#879bea','#788ad2']));
        if(i%10===0)stars.push([x,y,rand()*6]);
      }
    }
    const radius=room?20:small?10:15;
    const g=ctx.createRadialGradient(sunX,sunY,5,sunX,sunY,radius*4);
    g.addColorStop(0,color('#fff8bdd9','#e9dfff50'));
    g.addColorStop(1,color('#fff4b400','#cdd7ff00'));
    r(0,0,W,H,g);
    if(night){
      for(let i=-radius;i<=radius;i++){
        const edge=Math.round(Math.sqrt(radius*radius-i*i));
        const right= Math.round(Math.sqrt(Math.max(0, (radius-1)**2-(i+4)**2)));
        const length=Math.min(2*edge+1,edge+6-right);
        r(sunX-edge,sunY+i,Math.max(0,length),1,'#fff4cd');
      }
    }else{
      ellipse(sunX,sunY,radius,radius,'#fffad3');
      ellipse(sunX+1,sunY-1,radius-1,radius-1,'#fffdeb');
    }
  }
  // Stair-stepped banks of light and shadow give the clouds their volume.
  function cumulus(x,y,scale,profile,far=false){
    const shades=night ? (far?['#795b94','#966a9b','#b57a9c','#e9949a']:['#474784','#5c5294','#8c67a2','#d587ab'])
      : (far?['#f8e1cc','#fff0d6','#fff5e5','#fffaee']:['#98cced','#c8e2f5','#fff1de','#fffdf1']);
    const cloud=(a,b,rx,ry,tone)=>{
      const rad=Math.max(1,Math.round(ry*scale));
      ellipse(x+Math.round(a*scale),y+Math.round(b*scale),Math.ceil(rx*scale),rad,shades[tone]);
    };
    profile.forEach(([a,b,rx,ry])=>cloud(a,b,rx,ry,3));
    profile.forEach(([a,b,rx,ry])=>cloud(a+1,b+2,rx-1,ry-1,2));
    const mx=profile[0][0], lastX=profile[profile.length-1][0];
    // A cooler, broken shadow under the lit edge, picked out in small steps.
    if(profile.length>6&&!far){
      const patches=[[-28,-3,7,4],[-19,-5,8,7],[-15,-11,5,4],[-12,-8,7,5],[-7,-5,10,5],[5,-5,8,8],[10,-13,7,8],[14,-20,8,8],[17,-8,11,5],[23,-6,5,7],[29,-3,6,5],[35,0,8,3]];
      if(lastX>50){
        patches.forEach(([a,b,w,h])=>cloud(a,b,w,h,1));
        cloud(14,-11,7,4,0);cloud(9,-8,7,4,0);
        cloud(-8,-4,5,4,2);cloud(7,-2,5,5,2);cloud(4,-4,4,2,3);
        cloud(0,0,5,4,2);cloud(27,-5,5,3,2);
        cloud(-21,-11,4,3,3);cloud(-22,-9,4,3,2);
        cloud(11,-30,6,3,3);cloud(10,-28,7,4,2);
      }
    }
    for(let j=mx+3;j<=lastX+5;j+=int(5,11)){
      const h=int(1,4),w=int(5,15);
      cloud(j,0,w+1,h+1,3);cloud(j+1,1,w,h,1);
      if(rand()>.6) cloud(j+2,2,w-1,Math.max(1,h-1),0);
    }
    const low=y+Math.ceil(4*scale);
    for(let j=0;j<14;j++){
      const xx=x+Math.round(int(mx-10,lastX+4)*scale);
      const yy=low+int(0,4);
      r(xx,yy,int(1,11),1,choose(shades));
    }
  }
  function clouds(){
    const bankA=[[-62,0,15,3],[-49,-3,14,6],[-36,-8,12,11],[-21,-9,17,13],[-10,-17,10,13],[4,-20,16,19],[16,-16,12,13],[25,-8,11,10],[34,-7,11,8],[45,-3,15,6],[62,0,12,2]];
    const bankB=[[-43,0,20,2],[-32,-4,8,6],[-19,-4,10,7],[-8,-9,11,12],[3,-13,9,10],[13,-8,12,11],[24,-3,9,6],[36,0,17,3]];
    const bankC=[[-25,0,10,1],[-16,-2,8,3],[-7,-5,6,6],[0,-5,7,7],[9,-2,8,5],[20,0,9,2]];
    const k=small?.60:1;
    if(room){
      cumulus(W*.823,water-88,1.34,bankA);
      cumulus(W*.067,water-68,.99,bankB);
      cumulus(W*.18,water-116,.83,bankC);
      cumulus(W*.62,water-123,.55,bankC);
    }
    if(!room)cumulus(W*.68,water-53*k,(H<154?.98:1.18)*k,bankA);
    cumulus(W*.98,water-54*k,.97*k,bankB);
    cumulus(sunX+59*k,water-42*k,.57*k,bankB,true);
    cumulus(sunX-33*k,water-24*k,.68*k,bankB,true);
    if(!small&&W>505)cumulus(W*.382,water-61*k,.61*k,bankC);
    cumulus(W*.075,water-8,.80*k,bankB,true);
    cumulus(W*.245,water-6,.64*k,bankB,true);
    cumulus(W*.01,water-31*k,.77*k,bankC);
    for(let i=0;i<30;i++){
      const cx=int(0,W),cy=int(water-(small?46:84),water-12);
      if((cx<W*.38&&cy<water-15)||Math.abs(cx-sunX)<24)continue;
      const fill=choose(night?['#ffc39855','#d89fca88']:['#fffbe2bb','#ffffff99','#ffeeccaa']);
      r(cx,cy,int(3,16),1,fill);
      if(i%4===0)r(cx-3,cy+1,int(5,24),1,fill);
    }
  }

  function skyline(){
    const haze=night?['#865b90','#6c5288','#50497e']:['#efcbbd','#c3cbd7','#97bbd8'];
    for(let i=0;i<3;i++) {
      for(let x=-5;x<W+5;){
        const width=int(4,14),h=(x<W*.35 || (x>sunX-40&&x<sunX+20))?int(2,10):int(6,31)-i*3;
        let y=water-Math.round(h*(small?.68:1));
        r(x,y,width,water-y,haze[i]);
        if(rand()>.55) r(x+2,y-int(1,5),width-3,5,haze[i]);
        if(rand()>.62)r(x+1,y-int(2,7),1,9,haze[i]);
        for(let j=y+2;j<water-2;j+=3) {
          if(rand()>.5)r(x+1,j,width-3,1,color('#ffffff42','#ffb77966'));
        }
        x+=width+int(-2,3);
      }
    }
    const styles=[
      ['#e8dfce','#a7c6d4','#92b5cd','#fff3d9','#89aec7'],
      ['#94bdd8','#649ec4','#548bb6','#fff2ce','#618eb8'],
      ['#c8dbe1','#80adcc','#6a9ac2','#fff4d4','#5588ad'],
      ['#6095bc','#457dab','#397099','#fed398','#2e5d88'],
      ['#f9d2b5','#92b4ca','#77a2c5','#ffedc5','#648bb6']
    ];
    const nocturne=[
      ['#5b537e','#433f72','#444679','#eeb28f','#413b68'],
      ['#4b5387','#37386e','#434173','#e08a84','#2b315e'],
      ['#575d91','#323a6e','#434975','#ecaf94','#3b3d72'],
      ['#39416f','#272b53','#32385c','#a97d8d','#202756'],
      ['#6c5278','#444276','#494377','#e9a481','#3f3a65']
    ];
    function building(x,w,h,kind,type,antenna=0) {
      const [front,side,glass,light,stroke]=(night?nocturne:styles)[kind];
      const base=water+1, y=base-h, sideW=Math.max(3,Math.floor(w*.31)),face=w-sideW;
      r(x,y,w,h,front);r(x+face,y,sideW,h,side);
      r(x,y,1,h,light);r(x,y,w,1,stroke);
      r(x+1,y,face-1,1,light);
      if(antenna>0) {
        r(x+3,y-antenna,1,antenna,stroke);
        r(x+2,y-3,4,4,side);r(x+2,y-3,4,1,light);
        if(antenna>=7)glints.push([x+3,y-antenna,int(0,9)]);
      }
      if(type===0){
        r(x+2,y-2,w-5,2,side);
        for(let j=y+2;j<base;j+=4){
          r(x+2,j,face-2,2,glass);
          r(x+face+1,j,sideW-2,2,stroke);
          if(rand()<.38)r(x+int(2,face-3),j,2,1,light);
        }
      } else if(type===1) {
        for(let a=2;a<w-1;a+=3) {
          r(x+a,y+2,2,h-2,a<face?glass:stroke);
          if(a===2)r(x+a,y+1,1,h-1,front);
          for(let j=y+3;j<base;j+=4){
            r(x+a,j,2,1,a<face?front:side);
            if(rand()>.7)r(x+a,j-1,1,1,light);
          }
        }
        r(x+1,y+2,w-2,1,front);
      } else {
        for(let j=y+3;j<base;j+=4){
          for(let a=2;a<w-1;a+=3) {
            r(x+a,j,2,2,rand()>.82 ? light : a<face?glass:stroke);
          }
          if(type===3 && j%2) r(x-1,j+2,w+2,1,side);
        }
      }
    }
    const hi=(pos,w,h,kind,type,a,off=0)=>{
      const x=Math.round(W*pos)+off;
      building(x,Math.max(8,Math.round(w*(small?.65:1))),Math.round(h*(small?.66:1)),kind,type,a);
    };
    hi(.56,10,33,0,1,4);hi(.58,19,26,2,0,3);
    hi(.615,14,53,2,1,7);hi(.63,24,44,0,2,0);
    hi(.68,23,66,1,0,3);hi(.702,10,50,4,1,2);
    hi(.72,29,45,2,0,0);
    // A stepped office tower and a smaller apartment complex.
    hi(.789,22,92,1,1,6);hi(.78,14,83,2,1,0);
    hi(.812,16,70,3,0,0);hi(.818,15,47,2,2,5);
    hi(.862,32,52,2,2,4);hi(.901,14,70,0,0,8);
    hi(.956,28,82,3,1,0);hi(.985,15,60,4,3,0);
    hi(.534,12,19,2,2,2);hi(.57,24,16,1,0,0);
    hi(.59,16,28,1,1,0);hi(.644,24,32,1,0,4);hi(.677,18,34,3,2,0);
    hi(.755,20,56,3,1,8);hi(.849,18,38,4,0,0);hi(.921,26,58,3,0,5);
  }

  function river(){
    const g=ctx.createLinearGradient(0,water,0,H);
    g.addColorStop(0,color('#98cfdf','#49457d'));
    g.addColorStop(1,color('#339ec5','#151c4a'));
    r(-8,water,W+16,H-water,g);
    for(let i=0;i<W*1.35;i++){
      const x=int(0,W+10),y=int(water,H);
      const shimmer=Math.abs(sunX-x)<int(4,25)+(y-water)*.6;
      const col=shimmer?choose(night?['#c7c5f0','#a99bde','#f6c9b0']:['#fff9d8','#fff2b7','#ffdaa3']) :
        choose(night?['#514681','#272f5b','#776294','#67659b','#323967']:['#79ccdd','#358bb1','#c2e6e5','#a4d9e3','#428fb5']);
      if(rand()>.69)ripples.push([x,y,int(1,6),col,rand()*6]);
      else r(x,y,int(1,6),1,col);
    }
    r(-8,water,W+16,1,color('#fff5d2','#efab98'));
    for(let i=0;i<20;i++){
      const x=int(0,W);
      if(x>sunX-38&&x<sunX+25)continue;
      for(let j=0;j<int(3,20);j++){
        r(x+int(-3,2),water+j, int(1,4),1,night?'#ffb580b3':'#ffdfafa6');
      }
    }
  }
  function pagoda(x,base,height){
    const ink=color('#5a728e','#2b3051'), gold=color('#fcad4c','#ef8640'), shine=color('#fff3ad','#ffdf85'), shadow=color('#cb724b','#873d46');
    const y=base-height;
    r(x,y,1,height,ink);r(x,y+1,1,8,shine);
    for(let j=7;j<height-6;j++){
      const f=j/height;
      let w=Math.max(1,Math.floor(8*f*f))+(j%4===2?1:0);
      if(f>.58&&f<.8)w+=2;
      r(x-w,y+j,2*w+1,1,ink);
      r(x-w+1,y+j,w,1,j%3?gold:shine);
      r(x+1,y+j,w-1,1,j%4===3?gold:shadow);
      if(j%2===0)p(x-w,y+j,gold);
    }
    for(let i=0;i<4;i++) {
      r(x-6-i,base-7+2*i,13+2*i,2,ink);
      r(x-6-i,base-7+2*i,11+i,1,shine);
    }
  }
  function riversideRoof(x,y,w,h,steps){
    const dark=color('#445571','#202241'), edge=color('#a54f36','#75364b'), light=color('#ffe091','#ffcb72');
    const roof=color('#ef7f42','#db6135');
    r(x-w+2,y,w*2-3,8,dark);r(x-w+3,y+2,w*2-6,4,color('#ffdfaf','#ffb05b'));
    for(let j=x-w+3;j<x+w-3;j+=5)r(j+1,y+1,3,6,dark);
    for(let t=0;t<steps;t++){
      const a=w-3*t,b=h-2*t,top=y-4*t-b;
      for(let j=0;j<=b;j++){
        const rad=Math.max(0,Math.round(a*Math.pow(j/b,1.35)));
        r(x-rad,top+j,rad*2+1,1,dark);
        if(rad>1){
          r(x-rad+1,top+j,rad*2-1,1,(j+t)%3?roof:edge);
          r(x,top+j,rad,1,edge);
          r(x-rad,top+j,2,1,light);
          p(x+rad,top+j,light);
        }
      }
      r(x-a-2,top+b,a*2+5,1,dark);
      r(x-a-1,top+b-1,a*2+2,1,light);
      line(x-a-1,top+b-1,x-a-3,top+b-4,light);
      line(x+a+1,top+b-1,x+a+3,top+b-4,light);
      r(x,top-4,1,5,edge);r(x,top-4,1,2,light);
    }
  }
  function broadleaf(x,y,rad,front){
    const s=night?(front?['#10172e','#151e37','#202d50','#2c4061','#505580']:['#212645','#263154','#334872','#525884','#986789'])
      :(front?['#123957','#14535f','#167364','#3ba36d','#88c968']:['#245775','#236c79','#298888','#5aaa79','#b2d567']);
    ellipse(x,y,rad,rad,s[0]);
    for(let i=0;i<rad*2;i++){
      const a=rand()*6.28,dist=rand()*rad;
      const xx=x+Math.round(Math.cos(a)*dist),yy=y+Math.round(Math.sin(a)*dist);
      const w=int(2,Math.max(2,Math.floor(rad*.53)));
      const value=yy>y+2?0:yy>y-3?1:2;
      ellipse(xx,yy,w,w,s[value]);ellipse(xx-1,yy-1,w-1,w-1,s[value+1]);
      for(let j=0;j<w*1.3;j++) {
        const xx2=xx+int(-w,w),yy2=yy-int(1,w+1);
        r(xx2,yy2,int(1,2),1,s[Math.min(4,value+int(0,2))]);
      }
    }
    for(let i=0;i<rad*2;i++){
      const xx=x+int(-rad,rad),yy=y+int(-rad,rad);
      r(xx,yy,int(1,3),1,choose(s));
    }
  }
  function embankment(a,b){
    const dark=color('#244361','#151d3c'),lit=color('#f9d6a0','#fa8956');
    for(let x=a;x<b;x+=int(6,13))broadleaf(x,water-4,int(3,8),false);
    let x=a+1;
    while(x<b-10) {
      const width=int(8,16),h=int(3,9),sy=water-h;
      r(x,sy,width,h,dark);
      r(x+1,sy+1,width-3,h-1,color('#f6ddbc','#5d4760'));
      r(x-1,sy-1,width+2,2,choose([color('#ab5643','#9a4644'),color('#407495','#454172')]));
      for(let dx=x+2;dx<x+width-3;dx+=3)
        r(dx,sy+2,2,h>=5?3:1,rand()>.36&&night?lit:dark);
      x+=width+int(0,6);
    }
    r(a,water,b-a,2,dark);
    r(a,water,b-a,1,lit);
    for(let j=a;j<b;j+=8)r(j,water+1,1,int(1,3),dark);
  }
  function elevatedTrack(){
    const iron=color('#2d4865','#151c38'),blue=color('#6488a5','#34305a'),light=color('#c9c8bd','#b36263');
    const y=rail;
    for(let x=station+19;x<W+10;x+=58){
      r(x-4,y+7,9,water-y,iron);
      r(x-4,y+9,3,water-y-7,blue);r(x-5,y+12,1,water-y-9,light);
      r(x-6,y+8,13,4,iron);
      r(x-9,y+7,19,3,iron);r(x-8,y+8,6,1,blue);
      r(x-8,water+2,17,2,iron);r(x-9,water+4,19,1,blue);
      for(let j=0;j<9;j++)
        r(x+int(-8,4),water+int(5,16),int(1,7),1,iron+'af');
    }
    const width=W+10-station;
    r(station,y,width,8,iron);
    r(station,y+1,width,2,blue);r(station,y+4,width,2,blue);
    r(station,y+3,width,1,light);
    for(let x=station+2;x<W+10;x+=9){
      r(x,y+2,1,5,iron);r(x+1,y+2,1,4,light);
      if(night&&x%2===1)r(x-3,y+6,2,1,'#ffa556');
    }
  }
  function train(){
    const body=color('#fff7df','#abb3cc'), top=color('#ffffff','#d7d3df'), shade=color('#aac6ce','#69618a');
    const ink=color('#1b334f','#111733'), stripe=color('#f55837','#ea5044'),glass=color('#385975','#39365b');
    const length=62;
    r(3,4,180,10,ink);
    for(let n=0;n<3;n++){
      const x=n*length+1;
      r(x+1,2,58,11,ink);
      r(x+3,1,54,1,ink);r(x+4,2,53,1,top);
      r(x+2,3,56,10,body);
      r(x+8,0,12,1,shade);r(x+38,0,9,1,shade);
      r(x+15,1,7,1,shade);
      r(x+2,5,56,4,ink);
      for(let j=0;j<6;j++){
        const win=x+4+j*9;
        r(win,5,7,4,glass);
        r(win,5,7,1,color('#83bfd3','#fff8c7'));
        if(night)r(win,6,7,2,'#ffd47f');
        r(win+4,7,2,2,ink);p(win+3,8,ink);
        if(j===1 || j===4){
          r(win-1,4,9,9,shade);
          r(win,5,3,4,ink);r(win+4,5,3,4,ink);
          r(win+1,5,2,3,color('#527590','#fff3b6'));r(win+5,5,2,3,color('#608ca0','#ffe291'));
          r(win+3,9,1,4,body);
        }
      }
      r(x+2,10,56,2,stripe);r(x+2,12,56,1,color('#f7a341','#ff9e52'));
      r(x+2,13,56,1,ink);
      r(x+9,14,8,1,ink);r(x+42,14,8,1,ink);
    }
    // Sloped windscreen and headlights, mirrored cab on the last car.
    for(let side=0;side<2;side++){
      for(let j=0;j<11;j++){
        const edge=j<2?5-j:j<5?3-Math.floor((j-2)/2):1;
        const xx=side?185-edge:edge;
        r(side?178:xx,j+3,8-edge,1,j<2?body:j<7?ink:stripe);
        p(xx,j+3,ink);
        if(j===8)r(side?xx-2:xx+1,j+3,2,1,side?'#ff856b':'#fffbd6');
      }
    }
  }
  function utilityPole(x,y){
    const ink=color('#233e57','#10162b'),edge=color('#687d87','#3e4266');
    r(x,y,3,H,ink);r(x,y+1,1,H,edge);
    for(let dy of [3,10]){
      r(x-7,y+dy,18,2,ink);r(x-7,y+dy,18,1,edge);
      for(let offset of [-6,-3,5,8])r(x+offset,y+dy-2,2,3,ink);
    }
    r(x-3,y+18,5,9,edge); r(x-3,y+18,4,1,ink);
    line(x+1,y+34,x-11,y+22,ink);r(x-16,y+22,7,2,ink);
    r(x-16,y+24,6,1,color('#ffe8aa','#ffcc80'));
    if(!small){
      const pole=x-Math.round(W*(room?.30:.145));
      r(pole,y+45,2,32,ink);
      r(pole-4,y+47,11,2,ink);
      r(pole-2,y+53,8,1,ink);
      r(pole-3,y+45,1,2,ink);
      r(pole+5,y+45,1,2,ink);
      wire(pole-3,y+45,x-5,y+2,16,ink);
      wire(pole+5,y+45,x-2,y+2,15,ink);
      wire(pole+2,y+53,x+4,y+9,9,ink);
    }
    wire(x+5,y+2,W+10,y-6,5,ink);wire(x+8,y+9,W+10,y+7,4,ink);
  }
  function boat(x,y,t){
    const ink=color('#243751','#15182d'), canopy=color('#ed5535','#ee5e39');
    r(x+2,y-3,31,3,ink);r(x+3,y-3,29,1,canopy);r(x+5,y-2,27,1,'#ffb54e');
    r(x+5,y,24,1,ink);r(x+28,y-4,7,2,ink);r(x+32,y-5,4,2,ink);
    r(x+5,y-7,1,4,ink);r(x+24,y-7,1,4,ink);
    for(let j=8;j<22;j+=5) {
      r(x+j,y-5,2,2,ink);p(x+j,y-6,ink);
    }
    r(x+3,y-8,24,1,ink);r(x+4,y-9,20,1,canopy);r(x+6,y-10,16,1,'#ffc349');
    r(x+3,y-7,24,1,color('#ffefc4','#ffda6c'));
    r(x+30,y-8,1,5,ink);r(x+28,y-7,2,2,canopy);
    line(x+5,y-5,x-3,y,ink);
    for(let i=0;i<13;i++){
      const q=Math.floor(t*14+i*13)%19;
      r(x+2-q+(i%3)*11,y+(i%4),i%3+1,1,color('#fffde4','#c8c8fa'));
    }
    r(x+4,y+2,23,1,ink+'88');r(x+9,y+4,14,1,'#fd753994');
  }
    // The sign-in preview looks out over the same river from a desk.
  // Anchor the laptop, pottery and cat to the sill, independently of the city.
  function colors(){
    return night?{
      line:'#16132c', wood:'#744551',warm:'#a86050',shine:'#f3975e',shade:'#482c42',deep:'#2c203b',
      hair:'#db6d37',fur:'#ad4832',light:'#ffb957',belly:'#f3b97a',
      leaf:['#141f35','#193549','#345454','#798050','#d49c54']
    }:{
      line:'#392c42', wood:'#e49964', warm:'#f8b87b',shine:'#ffdf9d',shade:'#ab6151',deep:'#724051',
      hair:'#ff9a3c',fur:'#d65d2b',light:'#ffdf87',belly:'#fff0ca',
      leaf:['#174253','#10605a','#418a4e','#80b948','#d6e97b']
    };
  }
  function lights(){
    const c=colors(),cord=color('#32334a','#15142c');
    const jump=(x,y,span,v)=>Math.round(y+span*4*v*(1-v));
    wire(-5,6,W+3,6,32,cord);
    for(let x=11;x<W;x+=26){
      const y=jump(x,6,32,(x+5)/(W+8));
      r(x-1,y,3,4,cord);r(x-2,y+2,5,2,cord);
      ellipse(x,y+7,3,4,cord);
      ellipse(x,y+7,2,3,night?'#ffce6d':'#ffedb8');
      r(x-1,y+6,1,3,'#ffffde');
      if(night){
        for(let i=4;i>=1;i--)ellipse(x,y+7,2+2*i,3+2*i,i===1?'#ffdb7447':'#ffab4620');
      }
    }
    // Pothos, each blade drawn along its own midrib.
    function vine(x0,drop,dir){
      let x=x0;
      for(let y=-2;y<drop;y+=7){
        const sway=int(-2,2);
        line(x,y,x+sway,y+7,c.leaf[0]);x+=sway;
        if(rand()>.65)dir*=-1;
        const size=int(5,10);
        for(let i=0;i<size;i++){
          let w=Math.round(Math.sin((i+1)/(size+1)*Math.PI)*size*.38);
          let a=x+dir*(Math.round(i*.78)+1);
          r(a-w,y+i,2*w+1,1,c.leaf[0]);
          r(a-w+1,y+i,Math.max(1,2*w-1),1,dir>0?c.leaf[1]:c.leaf[2]);
          if(w>1)r(a,y+i,w-1,1,dir>0?c.leaf[2]:c.leaf[3]);
          if(dir<0&&i>0&&i<4)p(a+w-1,y+i,c.leaf[4]);
        }
        dir*=-1;
      }
    }
    for(let j=0;j<7;j++)vine(W-j*7,int(35,87)-4*j,1);
    for(let j=0;j<4;j++)vine(4+j*7,int(4,44)-3*j,-1);
  }
  function leafPot(x,y){
    const c=colors();
    ellipse(x,y+1,27,4,c.shade);
    for(let a=0;a<21;a++){
      const side=a%2===0?1:-1,length=int(16,47),stretch=rand()*1.3+.05;
      const tone=int(1,3);
      for(let i=0;i<length;i++){
        const h=i/length,bend=Math.round((1-Math.cos(h*1.6))*length*.85*stretch);
        const xx=x+side*bend;
        const yy=y-16-i+Math.round(h**4*length*stretch*.50);
        const w=Math.max(1,Math.round(Math.sin(Math.PI*h)*5));
        r(xx-w,yy,2*w+1,1,c.leaf[0]);
        r(xx-w+1,yy,w,1,c.leaf[tone]);
        r(xx,yy,Math.max(0,w-1),1,c.leaf[tone-1]);
        if(h>.25&&h<.91)p(xx,yy,c.leaf[tone+1]);
      }
    }
    for(let j=0;j<25;j++){
      const w=j<=5?19:16-Math.floor(j/5);
      r(x-w,y-24+j,2*w+1,1,c.line);
      if(j>0&&j!==5&&j!==24) {
        r(x-w+1,y-24+j,2*w-1,1,c.fur);
        r(x-w+2,y-24+j,w+3,1,c.hair);
        r(x-w+3,y-24+j,2,1,c.light);
      }
    }
  }
  function worktop(){
    const c=colors(),y=H-69;
    seed=834;
    r(0,y-7,W,H,c.line);r(0,y-6,W,2,c.shine);r(0,y-4,W,4,c.shade);
    r(0,y,W,1,c.line);r(0,y+1,W,68,c.wood);
    r(0,y+1,W,8,c.warm);r(0,y+2,W,1,c.shine);
    for(let n=0;n<4;n++){
      const yy=y+10+n*18;
      r(0,yy,W,1,c.shade);r(0,yy+1,W,1,c.warm);
    }
    for(let n=0;n<130;n++){
      const x=int(-5,W),yy=int(y+3,H);
      r(x,yy,int(3,24),1,choose([c.shine+'6b',c.shade+'95',c.warm+'aa']));
    }
    leafPot(12,y+16);
    laptop(Math.round(W*.335),y+17);
    cat(Math.round(W*.79),y+10);
    coffee(Math.round(W*.633),y+45);
    // A pencil beside a stack of notebooks at the right edge.
    const x=W-44;
    for(let j=0;j<3;j++){
      const xx=x+int(-3,3),yy=H-12-j*7;
      r(xx,yy,55,10,c.line);r(xx+1,yy+1,55,8,choose(['#e9654f','#52899e','#2b4562']));
      r(xx+4,yy+2,50,5,night?'#ae7971':'#ffe4aa');r(xx+5,yy+5,50,1,c.shade);
      r(xx+4,yy+2,50,1,night?'#d59871':'#fff3ce');
      r(xx+1,yy+1,1,7,c.shine);
    }
    r(x-1,H-30,56,2,c.line);
    for(let i=0;i<8;i++)r(x+i-1,H-30-i,60,1,i===7?c.line:color('#4e95a0','#344268'));
    r(x+11,H-36,19,2,c.belly);
    line(x-33,H-5,x-9,H-23,c.line);line(x-32,H-4,x-8,H-22,c.shine);line(x-31,H-3,x-7,H-21,c.fur);
    r(x-34,H-4,2,2,c.line);r(x-9,H-23,4,3,c.deep);
  }
  function laptop(x,y){
    const c=colors();
    const frame=color('#4a536c','#514564'),base=color('#b7b0bb','#876e8f'),rim=color('#f5e5ca','#ce9c86');
    const panel=color('#26385c','#193053');
    ellipse(x,y+22,78,10,c.shade);
    r(x-60,y-68,120,69,c.line);r(x-58,y-70,116,72,c.line);
    r(x-59,y-67,118,66,base);r(x-57,y-69,114,70,base);r(x-57,y-69,114,1,rim);
    r(x-58,y-67,116,66,frame);r(x-55,y-64,110,59,c.line);
    r(x-54,y-63,108,56,panel);
    for(let i=0;i<16;i++){
      r(x-54,y-63+i,24-i,1,'#ffffff0a');
      r(x-26-i,y-63+i,5,1,'#ffffff0a');
    }
    r(x-1,y-66,3,1,c.line);
    r(x-34,y-2,68,2,c.line);
    // A tiny headset logo as a screensaver, with a single status light.
    sprite.logo.forEach((row,j)=>{
      [...row].forEach((v,i)=>{
        if(v!=='.')r(x-20+2*i,y-51+2*j,2,2,swatch[v]);
      });
    });
    for(const [a,b] of [[28,-49],[-34,-33],[33,-21],[-27,-52]]){
      r(x+a,y+b-1,1,3,'#f4f5dc');r(x+a-1,y+b,3,1,'#f4f5dc');
    }
    r(x+24,y-60,16,10,c.line);r(x+25,y-59,14,8,'#81e4b1');
    r(x+26,y-52,3,3,'#81e4b1');r(x+25,y-50,2,1,'#81e4b1');
    line(x+29,y-55,x+31,y-53,c.line);line(x+31,y-53,x+35,y-57,c.line);
    for(let q=0;q<28;q++){
      const w=60+Math.floor(.37*q);
      r(x-w,y+q,2*w,1,c.line);
      if(q>0&&q<27)r(x-w+1,y+q,2*w-2,1,base);
      if(q>2&&q<17)r(x-w+6,y+q,2*w-12,1,frame);
    }
    for(let j=0;j<4;j++){
      for(let i=-7;i<7;i++){
        const left=i*8-Math.floor(j*.55);
        r(x+left,y+4+j*3,7,2,c.line);
        r(x+left+1,y+4+j*3,6,1,frame);
      }
    }
    r(x-19,y+14,38,2,c.line);
    r(x-18,y+18,36,8,frame);r(x-17,y+19,34,6,base);
    r(x-68,y+26,136,1,rim);r(x-69,y+27,138,4,c.line);
    r(x-68,y+28,136,2,frame);r(x-12,y+27,24,2,c.line);r(x+56,y+28,4,1,'#bcffd7');
  }
  function cat(x,y){
    const c=colors(),ink=c.line;
    ellipse(x+3,y,34,5,c.deep);
    // Ginger tabby facing out over the river.
    function shape(a,b,w,h){
      ellipse(x+a,y+b,w,h,ink);
      ellipse(x+a,y+b,w-1,h-1,c.fur);
      ellipse(x+a-2,y+b-1,w-3,h-2,c.hair);
    }
    shape(0,-23,20,23);
    shape(-10,-12,16,12);
    shape(10,-12,16,12);
    ellipse(x,y-17,18,16,c.hair);
    ellipse(x-13,y-2,8,3,ink);ellipse(x-13,y-2,7,2,c.belly);
    ellipse(x+7,y-4,9,3,c.hair);
    for(let j=0;j<3;j++){
      const off=-29+j*6;
      line(x-17-j,y+off,x-11,y+off+2,c.fur);line(x-17-j,y+off+1,x-10,y+off+2,c.fur);
      line(x+18+j,y+off,x+8,y+off+3,c.fur);line(x+18+j,y+off+1,x+9,y+off+3,c.fur);
    }
    line(x-17,y-20,x-20,y-17,c.light);
    line(x-20,y-17,x-23,y-16,c.light);
    ellipse(x-1,y-36,17,4,ink);ellipse(x-2,y-36,16,3,color('#36aaa0','#296c86'));
    r(x-11,y-35,8,1,'#b2e9c8');
    // Ears have different angles.
    for(let i=0;i<18;i++){
      const a=x-21+Math.floor(i/12);
      const b=x+13-Math.floor(i/10);
      r(a,y-69+i,2+i,1,ink);r(b-i,y-71+i,i+3,1,ink);
      if(i>1){
        r(a+1,y-69+i,i,1,c.hair);r(b-i+1,y-71+i,i+1,1,c.fur);
        r(a+1,y-69+i,1,1,c.light);r(b-i+1,y-71+i,Math.ceil(i*.68),1,c.hair);
        if(i>3)r(a+2,y-69+i,Math.floor(i*.37),1,'#ea8155');
      }
    }
    for(let i=-21;i<=21;i++){
      const w=Math.abs(i);
      const a=Math.round(Math.sqrt(Math.max(0,441-i*i))*.68);
      const bottom=y-50+a,top=y-50-a;
      r(x-3+i,top,1,1+a*2,ink);
      r(x-3+i,top+1,1,Math.max(1,a*2-1),c.hair);
      if(i>8&&a>4)r(x-3+i,bottom-3,1,3,c.fur);
      if(i<0&&a>4)r(x-3+i,top+1,1,1,c.light);
      if(w<13&&a>8){
        if(w<2||Math.abs(w-7)<2)r(x-3+i,top+1,1,w<2?7:5,c.fur);
      }
    }
    for(let q=0;q<3;q++){
      r(x-22,y-53+q*5,7-q,2,c.fur);r(x+11+q,y-54+q*5,6-q,2,c.fur);
    }
    line(x-31,y-51,x-23,y-49,ink);r(x-30,y-46,8,1,ink);
    line(x+16,y-47,x+23,y-49,ink);line(x+16,y-44,x+22,y-43,ink);
    r(x-17,y-61,6,4,c.hair);r(x+6,y-62,8,4,c.hair);
    line(x-22,y-59,x-21,y-51,c.light);line(x-22,y-51,x-20,y-47,c.light);
    line(x-16,y-32,x-18,y-24,c.light);r(x-14,y-35,4,1,'#fed686');
    line(x-24,y-16,x-25,y-10,c.light);r(x+1,y-32,2,3,c.line);r(x,y-30,4,2,c.light);
    r(x+10,y-62,2,2,c.light);
  }
  function coffee(x,y){
    const c=colors(),rim=color('#fff9db','#ffcb92'),side=color('#a7b3cc','#aa7092');
    ellipse(x+2,y,22,5,c.shade);ellipse(x,y,18,4,c.deep);
    ellipse(x+13,y-14,8,9,c.line);ellipse(x+13,y-14,7,8,rim);
    ellipse(x+13,y-14,5,6,c.line);ellipse(x+13,y-14,4,5,c.wood);
    for(let j=0;j<25;j++){
      const w=13-Math.floor(j/8);
      r(x-w,y-25+j,w*2+1,1,c.line);
      if(j<24){
        r(x-w+1,y-25+j,2*w-1,1,side);
        r(x-w+1,y-25+j,2*w-5,1,rim);
      }
    }
    ellipse(x,y-25,13,4,c.line);ellipse(x,y-25,12,3,rim);
    ellipse(x,y-24,10,2,c.deep);r(x-8,y-24,10,1,c.shade);
    for(let [j,row] of ['.xx.xx.','xxxxxxx','xxxxxxx','.xxxxx.','..xxx..','...x...'].entries()){
      for(let i=0;i<row.length;i++)if(row[i]==='x')p(x-5+i,y-16+j,'#ce5241');
    }
  }
  function smallMovements(t){
    const c=colors();
    const x=Math.round(W*.79),y=H-59;
    function tail(width,shell){
      for(let j=0;j<39;j++){
        const a=j/38;
        const xx=x+12+Math.round(15*Math.sin(2.92*a)+6*a*a*Math.sin(t*1.5));
        const yy=y-5+Math.round(a*24);
        const shade=j>31?c.belly:Math.floor(j/5)%2?c.hair:c.fur;
        ellipse(xx,yy,width,width,shell?c.line:shade);
        if(!shell&&j%2===0)p(xx+1,yy-2,c.light);
      }
    }
    tail(5,true);tail(4,false);
    const steamX=Math.round(W*.633);
    for(let k=0;k<3;k++)for(let j=0;j<=18;j++){
      const n=(Math.floor(t*6)+k*5+j)%21;
      const xx=steamX-6+k*5+Math.round(1.5*Math.sin(.46*n+t*3+k*2));
      if(j<14&&n<18)r(xx,H-55-n,1,2,n<9?'#fff5d4ce':'#fff5d478');
    }
    const lx=Math.round(W*.335);
    if(Math.sin(t*2)>.62)r(lx+56,H-24,4,1,'#49fdc1');
  }


  function setup(){
    const rect=canvas.getBoundingClientRect();
    if(!rect.width || !rect.height)return;
    const previousRoom=room;
    room=canvas.parentElement.classList.contains('riverside-room') && rect.height>=450;
    if(previousRoom!==room)clock=0;
    small=!room&&rect.width<710;
    const pixel=room?Math.min(rect.width/316,rect.height/321):small?1.6:rect.width<1100?1.8:Math.max(2,Math.min(3,rect.width/770));
    W=canvas.width=Math.round(rect.width/pixel);H=canvas.height=Math.round(rect.height/pixel);
    seed=8323;glints=[];ripples=[];stars=[];
    water=H-(room?Math.min(150,Math.round(H*.432)):small?17:24);rail=water-(small?13:19);
    station=Math.round(W*(small?.51:.553));
    sunX=Math.round(W*(room?.416:small?.38:.465));sunY=water-(room?82:small?41:49);
    sky=layer();skyGradient();
    seed=70;cloudsheet=layer(W+50,H);ctx.translate(25,0);clouds();
    seed=482;
    town=layer(W+16,H);ctx.translate(8,0);
    skyline();river();
    bank=layer(W+16,H);ctx.translate(8,0);
    const templeX=Math.floor(W*(small?.20:.355));
    embankment(-10,templeX+30);
    embankment(station-19,W+10);
    pagoda(templeX+16,water-3,small?22:33);
    pagoda(templeX-8,water-4,small?28:42);
    riversideRoof(templeX-21,water-5,12,9,2);
    riversideRoof(templeX+3,water-5,14,11,2);
    elevatedTrack();
    vehicle=layer(186,15);train();
    near=layer(W+24,H);ctx.translate(12,0);
    for(let x=station-11;x<station+27;x+=7)broadleaf(x,water-2,int(4,11),false);
    broadleaf(station-1,water-14,small?11:17,false);
    // Low masonry landing grounds the trees and hides the end of the track.
    const pier=color('#354b62','#12162f');
    const edge=station-(small?16:24);
    r(edge,water-1,small?40:50,5,pier);
    r(edge-1,water-2,small?42:52,2,color('#d0ad86','#7d5974'));
    for(let j=edge;j<station+21;j+=6){
      r(j,water-1,1,5,pier);
      r(j-1,water+4,3,1,pier);
    }
    for(let i=0;i<13;i++)r(edge+int(-4,24),water+int(5,8),int(1,9),1,pier+'84');
    for(let i=0;i<4;i++)broadleaf(edge+4+i*10,water-4,int(3,5),true);
    const poleX=W-(small?18:39);
    utilityPole(poleX,water-(small?64:96));
    for(let x=W+9;x>W-(small?28:66);x-=8) {
      broadleaf(x,H-2-int(0,9),int(8,14),true);
    }
    for(let x=0;x<4;x++){
      broadleaf(W-x*7,water-22+x*7,int(10,19),true);
    }
    for(let x=-6;x<W*.13;x+=10)broadleaf(x,H-5,int(9,17),true);
    broadleaf(0,water-13,17,true);broadleaf(20,water-4,small?7:14,true);
    broadleaf(38,water+3,11,true);
    if(!small&&!room) {
      for(let a=0;a<3;a++){
        const x=Math.floor(W*.276)+a*13;
        broadleaf(x,water-3,int(5,11),false);
      }
    }
    if(room){
      tabletop=layer();worktop();
      fringe=layer();lights();
    }
    paint();
  }
  // Repaint both palettes at one timestamp so every moving sprite is in
  // the same position during the fade. Drop the old layers once it ends.
  function colorset(){
    return {sky,town,bank,near,vehicle,cloudsheet,stars,glints,ripples,tabletop,fringe,night,w:W,h:H,room};
  }
  function loadColorset(palette){
    ({sky,town,bank,near,vehicle,cloudsheet,stars,glints,ripples,tabletop,fringe,night}=palette);
  }
  function compose(target=output){
    const t=clock;
    const a=Math.round(dx),b=Math.round(dx*1.7);
    ctx=target;
    ctx.drawImage(sky,0,0);
    stars.forEach(([x,y,phase])=>{
      if(Math.sin(t*1.4+phase)>.87) {
        r(x-1,y,3,1,'#d9daf1');r(x,y-1,1,3,'#f9f6fa');
      }
    });
    ctx.drawImage(cloudsheet,-25+Math.round(13*Math.sin(t*.045)),0);
    ctx.drawImage(town,a-8,0);
    glints.forEach(([x,y,phase])=>{
      if(Math.sin(t*2.8+phase)>.28)r(x+a,y,1,1,night?'#ff856c':'#f6573c');
    });
    ripples.forEach(([x,y,size,c,phase])=>{
      const offset=Math.round(3*Math.sin(t*1.5+phase));
      if(offset>=-2)r(x+offset+a,y,size,1,c);
    });
    ctx.drawImage(bank,b-8,0);
    const span=W-station;
    const trainX=station+b+Math.floor(span+16-((t*24+span*.88+16)%(span+250)));
    ctx.save();
    ctx.beginPath();ctx.rect(station+b,rail-15,W,15);ctx.clip();
    ctx.drawImage(vehicle,trainX,rail-15);
    ctx.restore();
    const bx=(t*6+W*(room?.394:.331)+7)%(W+64)-12;
    boat(Math.floor(bx),water+(small?10:14)+Math.round(.67*Math.sin(t*2.1)),t);
    const birds=[[0,0],[11,-5],[18,2],[29,-3],[40,-9]];
    for(let i=0;i<(small?3:5);i++){
      const x=Math.round(W*(room?.305:small?.185:.394)+birds[i][0]+Math.sin(t*.23)*W*.053);
      const y=Math.round(water-(room?111:small?57:83)+birds[i][1]+Math.sin(t*.66+i)*2);
      const flap=Math.round(Math.sin(t*5+i*2.9));
      const ink=color('#29597a','#11182e');
      p(x,y,ink);p(x+1,y-1,ink);p(x-1,y-1,ink);
      if(i%2===0){p(x-2,y-1-flap,ink);p(x+2,y-1-flap,ink)}
    }
    ctx.drawImage(near,-12+Math.round(dx*2.8),0);
    if(room){
      ctx.drawImage(tabletop,0,0);
      ctx.drawImage(fringe,0,0);
      smallMovements(t);
    }
  }
  function paint(){
    if(!sky)return;
    compose();
    if(lastScene&&fade>0) {
      if(lastScene.w!==W||lastScene.h!==H||lastScene.room!==room){
        lastScene=blend=null;fade=0;return;
      }
      const nextScene=colorset();
      loadColorset(lastScene);
      compose(blend.getContext('2d'));
      loadColorset(nextScene);
      output.globalAlpha=fade*fade*(3-2*fade);
      output.drawImage(blend,0,0);
      output.globalAlpha=1;
    }
  }
  function tick(time){
    frame=0;
    if(!visible||(still&&fade===0))return;
    if(!last)last=time;
    const dt=(time-last)/1000;
    if(dt>=1/(fade>0?48:20)) {
      if(!still)clock+=Math.min(dt,.11);
      last=time;
      dx+=(aim-dx)*Math.min(1,dt*3.8);
      if(fade>0){
        fade=Math.max(0,fade-dt*1.8);
        if(fade===0)lastScene=blend=null;
      }
      paint();
    }
    frame=requestAnimationFrame(tick);
  }
  function start(){if(!frame&&visible&&(!still||fade>0)){last=0;frame=requestAnimationFrame(tick)}}
  const observer=new ResizeObserver(setup);
  observer.observe(canvas);
  const visibility=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting; start()});
  visibility.observe(canvas);
  const host=canvas.parentElement;
  const pointerMove=e=>{if(e.pointerType==='mouse'&&!still&&!small)aim=(e.clientX/innerWidth-.5)*6};
  const pointerLeave=()=>{aim=0};
  host.addEventListener('pointermove',pointerMove);
  host.addEventListener('pointerleave',pointerLeave);
  setup();start();
  return {
    switchLight(isDark){
      if(isDark===night)return;
      if(!reduced.matches&&!still){
        lastScene=colorset();blend=layer();fade=1-fade;
      }
      night=isDark;setup();start();
    },
    pause(value){still=value;fade=0;lastScene=blend=null;paint();start()},
    get paused(){return still;},
    dispose(){
      observer.disconnect();
      visibility.disconnect();
      host.removeEventListener('pointermove',pointerMove);
      host.removeEventListener('pointerleave',pointerLeave);
      if(frame)cancelAnimationFrame(frame);
    }
  };
}
const faces=[
 ['.....xxxxxx.....','...xxnnnnnnxx...','..xnnnnnxnnnnx..','..xnnnnxxnnnnx..','.xnnnnxooxnnnnx.','.xnnxxooooxxnnx.','.xnxooooooooxnx.','.xnxooxoooxoxnx.','.xnxooxoooxoxnx.','.xnxoppoooppoxx.','.xnnxoooooooxnx.','.xnxnxoooooxnnx.','..xxxxxuuuxxxx..','...xrrxoooxrrx..','..xrprrxxxrrprx.','.xrrrrrrrrrrrrrx'],
 ['.....xxxxxx.....','...xxnnnwnnxx...','..xnnnnnnnnnnx..','.xnnnnnnnnnnnnx.','.xnnxxnnnxxxnnx.','.xnxuuxxxuuuxnx.','..xuuuuuuuuuux..','.xxuxxxxuxxxxux.','.xuxwowxuxwowxx.','.xxuxxxuuuxxxux.','..xuuuuuxuuuux..','...xxuuuuuuux...','.....xxkkkxx....','....xwuuuuuwx...','...xbwwuuuwwbx..','..xbbbbwuwbbbbx.'],
 ['....xxx.........','...xnnnx........','...xnxxxxxxx....','....xnnnnnnnx...','...xnnnnnnnnnx..','..xnnnxxxxxnnnx.','..xnxooooooxnnx.','..xxooooooooxnx.','..xoooxoooxoox..','..xoooxoooxoox..','..xxxppoooppux..','...xxooooooox...','.....xxuuuxx....','....xtxoooxmx...','...xtmmxxxmmtx..','..xttmmmmmmmttx.'],
 ['.......xxx......','....xxxnnxx.....','...xnnnnnnxxxx..','..xnnnnnnnnnxx..','..xnnnnnnnnnnx..','..xnnxxxxxxxnx..','..xnxoooooooxx..','..xxooxoooxoox..','..xuooxoooxoux..','..xxooooooooox..','...xooxxxooox...','....xoooooox....','.....xxuuux.....','....xyxoooxyx...','...xyyyxxxyyyx..','..xryyyyyyyyyrx.']
];
function bitmap(rows,cls='',replacement={}){
  const entries={},lookup={...swatch,...replacement};
  rows.forEach((row,y)=>{
    for(let x=0;x<row.length;x++){
      const s=row[x];if(s==='.')continue;
      const left=x;while(row[x+1]===s)x++;
      const width=x-left+1;
      entries[s]=(entries[s]||'')+'M'+left+' '+y+'h'+width+'v1h-'+width+'z';
    }
  });
  const paths=Object.keys(entries).map(k=>'<path fill="'+lookup[k]+'" d="'+entries[k]+'"/>').join('');
  return '<svg class="pixel '+cls+'" viewBox="0 0 '+Math.max(...rows.map(l=>l.length))+' '+rows.length+'" shape-rendering="crispEdges" aria-hidden="true">'+paths+'</svg>';
}

function riversideIcon(category) {
  const name = category.toLowerCase().includes("network") ? "net"
    : category.toLowerCase().includes("hardware") ? "pc"
    : category.toLowerCase().includes("software") ? "app"
    : category.toLowerCase().includes("access") ? "folder" : "letter";
  return bitmap(sprite[name]);
}
function riversideLogo() {
  return bitmap(sprite.logo, 'riverside-logo-pixel');
}
function riversideAvatar(name, size = 31) {
  let value = 0;
  for (const char of name) value = (value * 31 + char.codePointAt(0)) >>> 0;
  const replacements = [{n:'#443046'}, {n:'#352846'}, {n:'#672f36'}, {n:'#273956'}];
  return '<span class="r-avatar">'+bitmap(faces[value % faces.length], '', replacements[value % replacements.length])+'</span>';
}
export { createRiversideScene, riversideIcon, riversideAvatar, riversideLogo };
