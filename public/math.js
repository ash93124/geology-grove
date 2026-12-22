(function(root){
 const valid=(...x)=>x.every(Number.isFinite);
 const scale=(n,cm)=>valid(n,cm)&&n>0&&cm>=0?cm*n/100:null;
 const slope=(rise,run)=>valid(rise,run)&&run>0?{percent:100*rise/run,degrees:Math.atan(rise/run)*180/Math.PI}:null;
 const area=(w,l)=>valid(w,l)&&w>=0&&l>=0?{area:w*l,perimeter:2*(w+l)}:null;
 const traverse=legs=>{if(!Array.isArray(legs)||!legs.length||legs.some(([a,d])=>!valid(a,d)||a<0||a>=360||d<0))return null;let east=0,north=0,total=0;for(const [a,d] of legs){east+=Math.sin(a*Math.PI/180)*d;north+=Math.cos(a*Math.PI/180)*d;total+=d}return {east,north,total,closure:Math.hypot(east,north)}};
 const dms=(n,limit)=>{if(!valid(n)||Math.abs(n)>limit)return null;let s=Math.round(Math.abs(n)*3600*100)/100;const d=Math.floor(s/3600);s-=d*3600;const m=Math.floor(s/60);s-=m*60;return d+'° '+m+'′ '+s.toFixed(2)+'″ '+(limit===90?(n<0?'S':'N'):(n<0?'W':'E'))};
 root.GeoMath={scale,slope,area,traverse,dms};
})(typeof window==='undefined'?globalThis:window);
