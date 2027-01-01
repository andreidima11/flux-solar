// Vantis Solar Flow Card 1.9.4 • Lovelace • fără dependențe
(() => {
const icons = {
 solar:'M8 7a4 4 0 0 1 8 0M12 1v1M4 4l1 1m14 0 1-1M4 10h16l2 10H2zM9 10 8 20m7-10 1 10M3 15h18',
 load:'M3 10 12 3l9 7v9q0 2-2 2H5q-2 0-2-2zM9 21v-7h6v7',
 grid:'M5 22 12 2l7 20M4 8h16M2 13h20M6 20l9-7M18 20l-9-7',
 battery:'M3 6h15q2 0 2 2v8q0 2-2 2H3q-2 0-2-2V8q0-2 2-2M23 10v4M5 10v4m4-4v4m4-4v4',
 extra:'M2 21V8l10-5 10 5v13M6 21V10h12v11M6 14h12M6 18h12',
 bolt:'M14 2 5 14h6l-1 8 9-13h-6z'
};
const icon = key => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[key]}" /></svg>`;
const css = `
:host{display:block;container-type:inline-size}
*{box-sizing:border-box}
ha-card{display:block;overflow:hidden;isolation:isolate;background:linear-gradient(164deg,#a8d7ff,#deefff 35%,#f8faff 65%,#eef3f8);color:#182d42;font:400 3.4cqw/1.2 system-ui,sans-serif;}
footer,.row,i{display:flex;align-items:center}
button{color:inherit;text-align:left;cursor:pointer;background:#ffffffdb;border:1px solid white;box-shadow:inset 0 1px 5px white,0 3px 14px #4e6f8e12;border-radius:4cqw;display:flex;flex-direction:column;justify-content:space-between;height:25cqw;padding:2.55cqw;font:inherit;position:relative;min-width:0;gap:1cqw}
button:active{transform:scale(.97)}
button:focus-visible{outline:2px solid #3167bc}
button:disabled{cursor:default}
button:hover{background:white}
.row{width:100%;justify-content:space-between}
i{justify-content:center;color:#406fa7}
i svg,ha-icon{width:5.2cqw;height:5.2cqw;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linejoin:round;stroke-linecap:round;--mdc-icon-size:5.2cqw}
em{font:500 4cqw system-ui;color:#48708d}
label{pointer-events:none;color:#52677b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;font-size:3.15cqw;letter-spacing:-.07cqw}
strong{font-size:5.25cqw;font-weight:580;letter-spacing:-.23cqw;white-space:nowrap;font-variant-numeric:tabular-nums}
strong small{letter-spacing:0;font:450 3cqw system-ui;color:#52677b}
main{position:relative}
.scene{position:relative;aspect-ratio:3/2}
.solar em{display:none}
.grid_export i,.grid_export em{color:#147858}
.load i,.load em{color:#b36519}
.wire{position:absolute;inset:0;width:100%;height:100%;fill:none;stroke-linecap:round;pointer-events:none}
.wire g{color:#27c98b;stroke:#9babb961;stroke-width:11}
.wire .blue{color:#489af6}
.wire .amber{color:#f3a342}
.wire .active{stroke:currentColor;filter:drop-shadow(0 0 7px currentColor)}
.pulse{stroke:white;stroke-width:7;stroke-dasharray:13 82;animation:power 1.2s linear infinite}
.reverse{animation-direction:reverse}
@keyframes power{to{stroke-dashoffset:-95}}
@media(prefers-reduced-motion:reduce){.pulse{animation:none}}
.stats,footer{margin:0 3.5cqw;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2cqw}
.stats{margin-top:-1cqw}
footer{padding:2cqw 0 3.5cqw;grid-template-columns:repeat(auto-fit,minmax(40%,1fr))}
footer:empty{padding:0 0 3.5cqw}
footer button{display:grid;grid-template-columns:auto 1fr;height:auto;align-items:center;gap:.8cqw 1.7cqw;padding:2.5cqw}
footer .row{display:contents}
footer i{grid-row:1/3;background:#e8f4ff;border-radius:50%;width:8cqw;height:8cqw}
footer label{grid-row:1;grid-column:2}
footer strong{font-size:4.7cqw;grid-column:2;grid-row:2}
footer em{grid-column:2;grid-row:3;font-size:3cqw;color:#147858}
footer em:empty{display:none}
footer button:only-child{grid-template-columns:auto 1fr auto}
footer button:only-child strong{grid-column:3;grid-row:1/3}
footer button:only-child em{grid-row:2}
footer .extra:only-child label{grid-row:1/3;font-size:3.7cqw}
ha-card[data-look="dark"]{
 --sky:#101317;--panel:#1e2329;--ink:#f3f6fa;--muted:#bbc3cd;--accent:#70b9ff;
 --ring:#52dfb0;--wall:#29303a;--roof:#384252;--edge:#657489;--pv:#293d61;
}
ha-card[data-look="noctis"]{
 --sky:#2b374e;--panel:#242e42;--ink:#fff;--muted:#bac0c6;--accent:#85c6ff;
 --ring:#52dfb0;--wall:#354660;--roof:#405573;--edge:#7187a6;--pv:#233759;
}
[data-look]:not([data-look="light"]){
 background:radial-gradient(ellipse at 50% 20%,#5495ff19,transparent 52%),var(--sky);
 color:var(--ink);color-scheme:dark
}
.night button{background:var(--panel);border-color:#ffffff12;box-shadow:0 2px 6px #0001}
.night button:hover{border-color:var(--accent)}
.night button:focus-visible{outline-color:var(--accent)}
.night label,.night strong small{color:var(--muted)}
.night i,.night em{color:var(--accent)}
.night .grid_export i,.night .grid_export em,.night footer em{color:#71e6bd}
.night .load i,.night .load em{color:#ffca82}
.night footer i{background:#ffffff0d}
.night .wire .green{color:#46dda9}
.night .wire .blue{color:#65baff}
.night .wire .amber{color:#ffc06d}
.night .wire>rect{fill:var(--roof);stroke:var(--edge)}
.night .wire>path[stroke]{stroke:var(--edge)}
.night .wire>path[fill]{fill:#ffd58b}
`;
const vantisCSS=`ha-card[data-classic=true][data-look]{
 background:var(--ha-card-background,var(--card-background-color,var(--sky,#fff)));
 color:var(--primary-text-color,var(--ink,#182d42));
 --panel:var(--secondary-background-color,#26364a);--muted:var(--secondary-text-color,#9baabb);
 --accent:var(--primary-color,#489af6)
}
[data-classic=true].day button:not(.inv-open,.fold,.mini,.solar,.load){background:var(--secondary-background-color,#edf4fa);box-shadow:none;border-color:var(--divider-color,#8593a044)}
ha-card{font-variant-numeric:tabular-nums;font-family:var(--primary-font-family,system-ui,sans-serif)}
ha-card[data-look=vantis]{
 --sky:#0c1421;--panel:#182638;--ink:#eef5ff;--muted:#a4b7ce;--accent:#8dbfff;
 --ring:#84e5bb;--wall:#20344c;--roof:#324e70;--edge:#6483a5;--pv:#132941;
 background:var(--vantis-background,linear-gradient(155deg,#162233,#0a111c 75%));
 border-color:#ffffff19;box-shadow:0 6px 22px #0002
}
[data-flow=out] .mini-details{color:var(--ring,#147858)}
[data-flow=in] .mini-details{color:var(--accent,#175a97)}
[data-look=vantis] .hist-toggle{background:transparent;color:var(--accent);box-shadow:none}
ha-card button.fold{margin:0 auto 2cqw;width:93%;height:auto;min-height:32px;align-items:center;justify-content:center;padding:0;background:transparent;box-shadow:none;border:0;color:var(--accent,#175a97)}
.fold svg{transform:rotate(180deg)}
/* Compact view. The whole banner is one accessible expand button. */
ha-card button.mini{
 --mc:#087455;--dim:#415b72;--line:#31556b27;--base:#f1f7fc;--haze:#bad9ef;
 width:100%;height:auto;min-height:clamp(90px,28cqw,136px);position:relative;
 display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-content:center;
 gap:clamp(7px,2.2cqw,13px) 2cqw;padding:3.3cqw 4cqw 3.3cqw 37%;
 background:linear-gradient(102deg,var(--haze),var(--base) 47%);box-shadow:none;
 border:0;border-radius:0;font-variant-numeric:tabular-nums;isolation:isolate
}
ha-card.night button.mini{--mc:#89edbf;--dim:var(--muted);--line:#c1ddfc26;--base:var(--sky);--haze:#294665}
ha-card[data-classic=true] button.mini{--base:var(--card-background-color,transparent);--dim:var(--secondary-text-color);color:var(--primary-text-color)}
.mini:focus-visible{outline-offset:-3px}
.mini:active{transform:none}
.mini-landscape{position:absolute;inset:0 auto 0 0;width:41%;pointer-events:none;overflow:hidden;mask-image:linear-gradient(90deg,black 77%,transparent);-webkit-mask-image:linear-gradient(90deg,black 77%,transparent)}
.mini-landscape .mini-sky{position:absolute;top:0;left:0;width:90%;height:39%;overflow:hidden;mask-image:linear-gradient(black 68%,transparent);-webkit-mask-image:linear-gradient(black 68%,transparent)}
.mini-sky .sun-core{r:17px}
.mini-landscape .mini-house{position:absolute;bottom:1%;left:3%;width:84%;height:79%;overflow:visible}
[data-sky=false] .mini-landscape .mini-house{height:92%;bottom:4%}
.mini-line{fill:none;stroke-width:18;stroke-linecap:round;stroke:#7796ae80}
[data-sun=on] .mini-pv{stroke:#22cb8a}
[data-demand=on] .mini-use{stroke:#ffb352}
.mini-pulse{fill:none;stroke:white;stroke-width:10;stroke-dasharray:20 102;stroke-linecap:round;opacity:0}
[data-flow=in] .mini-import{stroke:#409ff7}
[data-flow=out] .mini-export{stroke:#22cb8a}
[data-flow=in] .mini-import+.mini-pulse,[data-flow=out] .mini-export+.mini-pulse,
[data-sun=on] .mini-pv+.mini-pulse,[data-demand=on] .mini-use+.mini-pulse{opacity:1;animation:mini-flow 1.65s linear infinite}
@keyframes mini-flow{to{stroke-dashoffset:-122}}
@media(prefers-reduced-motion:reduce){.mini .mini-pulse{animation:none}}
.mini-reading{display:grid;min-width:0;gap:1cqw;line-height:1.15;align-content:center}
.mini-reading>span{display:block;color:var(--dim);font-size:clamp(11px,3.35cqw,16px);font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;letter-spacing:-.02em}
.mini-reading>b{font-size:clamp(14px,5.55cqw,28px);font-weight:620;letter-spacing:-.04em;white-space:nowrap}
.mini-reading>b[data-long=true]{font-size:clamp(12px,4.35cqw,23px)}
.mini-reading small{margin-left:.3em;font-size:.58em;letter-spacing:0;font-weight:475}
.mini-pv-value{color:var(--mc)}
.mini-demand{text-align:right}
.mini-details{display:flex;align-items:center;gap:1.3cqw;grid-column:1/-1;min-width:0;border-top:1px solid var(--line);padding-top:2cqw;color:var(--dim);font-size:clamp(10px,3cqw,14px);line-height:1.3;letter-spacing:-.012em}
.mini-status{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;font-weight:550}
.mini-grid-power{margin-left:auto;white-space:nowrap;font-size:1.16em;font-weight:620;letter-spacing:-.02em}
@container(max-width:355px){
 ha-card button.mini{padding-right:3cqw;padding-left:36%;column-gap:1cqw}
}
@container(max-width:265px){
 ha-card button.mini{min-height:76px;padding:3cqw 3cqw 3cqw 31%}
 .mini-landscape{width:34%}
 .mini-details,.mini-reading>span{font-size:9px}
 .mini-reading>b{font-size:5.3cqw}
 .mini-reading>b[data-long=true]{font-size:4.2cqw}
}
[data-size=small] .scene button.inv-open:before{width:6.4cqw;height:6.18cqw}
`;
// Orthographic projection onto the east-west and vertical axes. HA azimuth
// starts at north and increases clockwise. Compress the sky to fit the roof.
function solarPoint(az,el){
 const rad=Math.PI/180;
 return [200-164*Math.sin(az*rad)*Math.cos(el*rad),79-52*Math.sin(el*rad)];
}
const wxLabels={
 sunny:['Sunny','Senin'],'clear-night':['Clear night','Noapte senină'],partlycloudy:['Partly cloudy','Parțial noros'],
 cloudy:['Cloudy','Noros'],rainy:['Rain','Ploaie'],pouring:['Heavy rain','Ploaie torențială'],
 snowy:['Snow','Ninsoare'],'snowy-rainy':['Sleet','Lapoviță'],hail:['Hail','Grindină'],
 fog:['Fog','Ceață'],windy:['Windy','Vânt'],'windy-variant':['Wind and clouds','Vânt și nori'],
 lightning:['Thunderstorm','Furtună'],'lightning-rainy':['Thunderstorm and rain','Furtună cu ploaie'],
 exceptional:['Exceptional weather','Vreme excepțională']
};
const numberOrNull=value=>typeof value==='number'&&Number.isFinite(value)?value:
 typeof value==='string'&&value.trim()&&Number.isFinite(Number(value))?Number(value):null;
function skyData(c,h,lang,fmt){
 const weather=h.states[c.weather],sun=h.states[c.sun],raw=weather?.state;
 const condition=Object.hasOwn(wxLabels,raw)?raw:'';
 const az=numberOrNull(sun?.attributes?.azimuth),el=numberOrNull(sun?.attributes?.elevation);
 const night=c.sun?sun?.state==='below_horizon'||(sun?.state==='above_horizon'&&el!=null&&el<0):condition==='clear-night';
 const valid=az!=null&&az>=0&&az<=360&&el!=null&&el>=-90&&el<=90&&['above_horizon','below_horizon'].includes(sun?.state);
 const point=c.sun?(valid&&!night?solarPoint(az,el):null):
   ['sunny','partlycloudy'].includes(condition)?[126,40]:null;
 const temp=numberOrNull(weather?.attributes?.temperature);
 const unit=weather?.attributes?.temperature_unit||h.config?.unit_system?.temperature||'';
 const label=condition?wxLabels[condition][lang==='ro'?1:0]:'';
 const text=label&&temp!=null?label+' · '+fmt.format(temp)+unit:label;
 const angle=valid?fmt.format(az)+'° / '+fmt.format(el)+'°':'';
 return {condition,night,point,text,angle};
}
// Soft, layered silhouettes in the same palette as the roof and sky.
function cloudDefs(id,night,storm){
 const high=night?'#9eb1c8':storm?'#b4c7da':'#ffffff';
 const low=night?'#304867':storm?'#5c7392':'#9ab9d3';
 return `<linearGradient id="${id}-mist" x1="0" y1="0" x2=".12" y2="1">
 <stop stop-color="${high}" stop-opacity=".95"/><stop offset=".58" stop-color="${high}" stop-opacity=".7"/>
 <stop offset="1" stop-color="${low}" stop-opacity=".12"/></linearGradient>
 <filter id="${id}-soft" x="-14%" y="-28%" width="128%" height="156%"><feGaussianBlur stdDeviation="7"/></filter>
 <g id="${id}-p0" filter="url(#${id}-soft)">
  <path fill="url(#${id}-mist)" d="M5 147Q21 110 75 110Q100 56 160 66C192 -4 293 -2 322 79Q372 71 392 115Q428 114 445 147C335 187 101 196 5 147Z"/>
  <path fill="url(#${id}-mist)" opacity=".68" d="M41 145Q64 98 128 111Q161 72 201 107Q261 55 317 115Q367 103 413 146Q286 196 41 145Z"/>
 </g>
 <g id="${id}-p1" filter="url(#${id}-soft)">
  <path fill="url(#${id}-mist)" d="M1 121Q39 82 101 94Q135 34 202 63C265 2 316 52 334 84Q367 77 395 107Q422 108 447 124C335 164 94 166 1 121Z"/>
  <path fill="url(#${id}-mist)" opacity=".52" d="M18 127Q57 94 130 111Q177 69 238 95Q316 86 372 122C266 165 114 148 18 127Z"/>
 </g>`;
}
function windMotion(attrs={}){
 const raw=numberOrNull(attrs.wind_speed);
 const unit=String(attrs.wind_speed_unit||'km/h').trim().toLowerCase();
 const scales=new Map([['km/h',1],['kph',1],['kmh',1],['m/s',3.6],['mph',1.609344],['mi/h',1.609344],
  ['kn',1.852],['kt',1.852],['kts',1.852],['knots',1.852],['ft/s',1.09728]]);
 const speed=raw!=null&&raw>=0&&scales.has(unit)?raw*scales.get(unit):null;
 const compass='N NNE NE ENE E ESE SE SSE S SSW SW WSW W WNW NW NNW'.split(' ');
 const idx=compass.indexOf(String(attrs.wind_bearing).toUpperCase());
 const degrees=idx<0?numberOrNull(attrs.wind_bearing):idx*22.5;
 const east=degrees==null||degrees<0||degrees>360?null:Math.sin(degrees*Math.PI/180);
 // Screen east is left. An easterly blows towards the right.
 const direction=east!=null&&east<-.05?'normal':'reverse';
 const rate=speed==null ? .64 : speed===0 ? 0 : Math.min(4.5,.24+speed*.058);
 const tilt=Math.round((east??.4)*Math.min(28,(speed??12)*.72));
 return {rate,direction,tilt};
}
function moveClouds(svg,wind){
 svg.style.cssText='--slope:'+wind.tilt+'deg';
 // Retime the existing loop at its current position. Also works while the compact view is hidden.
 for(const el of svg.querySelectorAll('.cloud-bank')){
  const period=el.getAttribute?.('data-depth')==='cirrus'?102:65;
  const seconds=period/(wind.rate||1);
  const a=el.getAnimations?.().find(anim=>anim.animationName==='sail');
  let phase=0;
  if(a&&Number(a.effect?.getTiming().duration)>0){
   const prev=a.effect.getTiming();
   phase=((a.currentTime||0)/prev.duration)%1;
   if(prev.direction!==wind.direction)phase=1-phase;
  }
  el.style.cssText='--dir:'+wind.direction+';--seconds:'+seconds+'s;--play:'+(wind.rate?'running':'paused');
  if(a)a.currentTime=phase*seconds*1000;
 }
}
function skyArt(condition,night,showSun,id='sky'){
 const mix=condition==='snowy-rainy',snow=mix||condition==='snowy',hail=condition==='hail';
 const rain=mix||['rainy','pouring','lightning-rainy'].includes(condition);
 const storm=condition.startsWith('lightning'),wind=condition.startsWith('windy');
 const cloudy=rain||snow||hail||storm||['cloudy','windy-variant','partlycloudy','exceptional'].includes(condition);
 const dim=cloudy&&condition!=='partlycloudy';
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 if(!night&&!showSun&&!condition)return '';
 const gradient=(name,colors)=>`<radialGradient id="${id}-${name}">${colors.map(([offset,color,alpha])=>`<stop offset="${offset}" stop-color="${color}" stop-opacity="${alpha}"/>`).join('')}</radialGradient>`;
 let svg=`<defs>
 ${gradient('aura',[[0,'#fffada',1],[.12,'#fff5b9',.95],[.22,'#ffcb74',.53],[.48,'#ffb544',.17],[1,'#ff994a',0]])}
 ${gradient('disc',[[0,'#fff',1],[.8,'#ffffef',1],[.96,'#fff6b8',1],[1,'#ffda80',.86]])}
 ${gradient('halo',[[0,'#e1efff',.37],[1,'#a4c4ff',0]])}
 ${cloudy?cloudDefs(id,night,storm):''}
 </defs>`;
 if(night){
  svg+=`<g class="stars" fill="#e1eeff">${repeat(27,i=>`<circle cx="${14+(i*83)%369}" cy="${11+(i*31)%89}" r="${i%3===0?1.12:.64}"/>`)}</g>
   <circle cx="305" cy="40" r="44" fill="url(#${id}-halo)"/>
   <path class="moon" fill="#fff5da" d="M296 18a18 18 0 1 0 23 23 18 18 0 0 1-23-23"/>`;
 }
 if(showSun)svg+=`<g class="sun-orbit" opacity="${dim ? .63 : 1}">
  <circle r="82" fill="url(#${id}-aura)"/>
  <g class="sun-rays" fill="#ffe6aa">${repeat(15,i=>`<path opacity="${.024+.015*(i%4)}" transform="rotate(${i*360/15})" d="M-1.6 -11L0 -${29+(i*31)%39}L1.6 -11Z"/>`)}</g>
  <circle class="sun-core" fill="url(#${id}-disc)" r="13.2"/>
 </g>`;
 // Fade the moving weather before the compact readings. Keep the sun and moon outside the mask.
 const fadeEdge=id==='mini-sky'&&(cloudy||wind||condition==='fog');
 if(fadeEdge)svg+=`<defs>
  <linearGradient id="${id}-edge" gradientUnits="userSpaceOnUse" x1="268" x2="384" y1="0" y2="0">
   <stop stop-color="white"/><stop offset=".25" stop-color="white" stop-opacity=".85"/>
   <stop offset=".75" stop-color="white" stop-opacity=".15"/><stop offset="1" stop-color="white" stop-opacity="0"/>
  </linearGradient>
  <mask id="${id}-weather" maskUnits="userSpaceOnUse" x="-1200" y="0" width="1600" height="117">
   <rect x="-1200" width="1600" height="117" fill="url(#${id}-edge)"/>
  </mask>
 </defs><g mask="url(#${id}-weather)">`;
 if(cloudy){
  // Repeat a 560-unit strip so clouds enter and leave at the edges without a jump.
  const bank=(name,items,opacity)=>{
   const strip=items.map(([which,x,y,w])=>`<use href="#${id}-p${which}" transform="translate(${x} ${y}) scale(${w/448})"/>`).join('');
   return `<g opacity="${opacity}" class="cloud ${name}"><g class="cloud-bank" data-depth="${name}">${[-560,0,560,1120].map(x=>`<g transform="translate(${x} 0)">${strip}</g>`).join('')}</g></g>`;
  };
  const shade=night ? .48 : storm ? .72 : 1;
  svg+=bank('cirrus',dim?[[1,-34,-26,260],[0,126,-33,225],[1,287,-14,276]]:[[1,-48,12,200],[0,216,-24,196],[1,352,19,144]],shade*(dim ? .67 : .45));
  svg+=bank('cumulus',dim?[[0,-121,-28,242],[1,40,-9,248],[0,201,-32,269],[1,389,-8,195]]:[[0,-61,-20,229],[1,240,-9,234]],shade*(dim ? .98 : .89));
 }
 if(rain||hail||snow){
  const wet=condition==='pouring'||storm;
  const sheets=(near)=>{
   const n=(wet?63:36)+(near?0:21),h=near?84:60;
   const streaks=repeat(n,i=>{
    const x=(i*173.37+(near?0:98))%536-68,y=i*31.15%h;
    const alpha=.24+(i*7%11)*.047;
    return rain&&(!mix||i%2)?`<path opacity="${alpha}" d="M${x.toFixed(1)} ${y.toFixed(1)}v${(near?6:3)+i%6}" />`:
     `<circle fill="currentColor" stroke="none" opacity="${alpha}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(near?1.45:.85)+i%3*.23}"/>`;
   });
   return `<g class="${near?'near':'far'}"><g class="rain ${snow?'snow':hail?'hail':''}" stroke-linecap="round" stroke="currentColor" stroke-width="${near?1:.6}">
   <defs><g id="${id}-fall-${h}">${streaks}</g></defs>
   ${repeat(5,i=>`<use href="#${id}-fall-${h}" y="${(i-2)*h}"/>`)}</g></g>`;
  };
  svg+=`<defs>
   <linearGradient id="${id}-fade" x2="0" y2="1"><stop stop-color="white" stop-opacity="0"/><stop offset=".23" stop-color="white"/><stop offset=".78" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient>
   <mask id="${id}-rain" maskUnits="userSpaceOnUse" x="0" y="24" width="400" height="108"><rect y="24" width="400" height="108" fill="url(#${id}-fade)"/></mask>
  </defs><g class="precip" mask="url(#${id}-rain)"><g class="slant">${sheets(false)}${sheets(true)}</g></g>`;
 }
 if(storm)svg+='<path class="bolt" d="M210 27l-14 27 9-2-7 19 5-1-10 26 18-33-5 1 9-19-9 2 8-20Z" fill="#ffeeb8"/>';
 if(wind||condition==='fog')svg+=`<g fill="none" stroke="#bfd8ef" stroke-width="${wind?1.7:14}" stroke-linecap="round">
  ${repeat(wind?3:6,i=>`<path class="${wind?'breeze':'fog'}" style="animation-delay:-${i*.8}s" d="M${35+i*109%235} ${wind?60+i*12:24+i*12}h${wind?86:112}${wind?'a7 7 0 1 0-7-7':''}"/>`)}
 </g>`;
 if(fadeEdge)svg+='</g>';
 return svg;
}
const skyCSS=`
/* Readings follow the two roof anchors, leaving the full sky free. */
ha-card main,ha-card .mini-landscape{
 --lit:#ffffff;--face:#e3e8ec;--shade:#a7b5c3;--glass:#7894a7;--room:#f9e1b5;--glow:.62;
 --pv-text:#087455;--sub:#43576b;--home:#172f46;
 padding-top:11cqw;
 background:linear-gradient(180deg,#c8e3fc 0%,#edf5fb 44%,#e0e9f1 76%,transparent 100%)
}
ha-card[data-sky=true] main,ha-card[data-sky=true] .mini-landscape{padding-top:34cqw;background:linear-gradient(180deg,#8ebfea 0%,#d1e8fc 28%,#f0f6fc 57%,#dce7ef 84%,transparent 100%)}
ha-card.night main,ha-card.night .mini-landscape{
 --lit:#8ca9c6;--face:#526b85;--shade:#2c425c;--glass:#42536a;--room:#f0b970;--glow:.9;
 --sub:#cbd9ed;--pv-text:#88f5c5;--home:#f3f8ff;
 background:linear-gradient(180deg,#142438 0%,#274264 38%,#203651 69%,transparent 100%)
}
ha-card[data-look=noctis] main,ha-card[data-look=noctis] .mini-landscape{background:linear-gradient(180deg,#263a54,#3b5371 46%,#344b67 75%,transparent)}
ha-card[data-look=dark] main,ha-card[data-look=dark] .mini-landscape{background:linear-gradient(180deg,#101821,#263545 49%,transparent)}
ha-card[data-night=true] main,ha-card[data-night=true] .mini-landscape{
 --lit:#7890aa;--face:#425977;--shade:#22344b;--glass:#504746;--room:#ebad66;--glow:1;
 --sub:#cedcf3;--pv-text:#94f3ca;--home:#f0f6ff;
 background:linear-gradient(180deg,#0b172b,#1d3657 42%,#1a2e47 78%,transparent)
}
ha-card[data-size=small] .scene{margin:0 8%}
ha-card .mini .mini-landscape{padding-top:0}
.house{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.sky{position:absolute;left:0;top:0;width:100%;height:auto;overflow:hidden;pointer-events:none;mask-image:linear-gradient(#000 61%,transparent 100%);-webkit-mask-image:linear-gradient(#000 61%,transparent 100%)}
.live-metrics{position:absolute;inset:0;pointer-events:none}
ha-card .live-metrics button{
 position:absolute;top:-6.5cqw;left:33.95%;width:43%;height:11cqw;transform:translateX(-50%);
 display:flex;flex-direction:column-reverse;align-items:center;justify-content:center;gap:.8cqw;padding:0;
 background:none;border:0;border-radius:1cqw;box-shadow:none;pointer-events:auto;color:var(--pv-text)
}
ha-card .live-metrics button.load{left:75.98%;color:var(--home)}
.live-metrics .row{display:none}
.live-metrics button:after{content:'';position:absolute;top:calc(100% + 1.15cqw);width:1px;height:12.8cqw;left:50%;background:currentColor;opacity:.5;pointer-events:none}
.live-metrics button.load:after{height:5.8cqw}
[data-size=small] .live-metrics button:after{height:9.85cqw}
[data-size=small] .live-metrics button.load:after{height:3.85cqw}
.live-metrics button label{font-size:3.65cqw;line-height:1.15;font-weight:510;letter-spacing:-.05cqw;color:var(--sub)}
.live-metrics button strong{font-size:6.4cqw;font-weight:630;line-height:1.04;letter-spacing:-.23cqw}
.live-metrics button strong small{font-size:3.35cqw;color:inherit;opacity:.86;letter-spacing:-.04cqw}
.live-metrics button:active strong{opacity:.7}
.stats{grid-template-columns:repeat(2,minmax(0,1fr));gap:2.5cqw;margin:0 3.5cqw}
ha-card[data-look] .stats button{height:auto;min-height:20cqw;display:grid;grid-template-columns:1fr auto;grid-template-rows:auto auto;gap:1.15cqw 1cqw;padding:3cqw 3.4cqw;align-items:center}
.stats .row{grid-column:2;grid-row:1/3;justify-content:center}
.stats em{display:none}
ha-card[data-look] .stats label{grid-column:1;grid-row:1;font-size:3.5cqw;font-weight:500;line-height:1.25}
ha-card[data-look] .stats strong{grid-column:1;grid-row:2;font-size:5.6cqw;letter-spacing:-.18cqw}
.stats i svg{width:5.6cqw;height:5.6cqw}
ha-card[data-size=small] .stats button{min-height:17cqw;padding:2cqw 2.8cqw}
ha-card[data-size=large] .stats button{min-height:24cqw}
ha-card[data-size=large] .stats strong{font-size:6.25cqw}
.sun-orbit{transition:transform 2.4s ease-in-out}
.sun-core{filter:drop-shadow(0 0 5px #fff3a7)}
.sun-rays{animation:solar-spin 100s linear infinite;transform-origin:0 0}
.stars,.moon{animation:glimmer 4s ease-in-out infinite alternate}
.cloud-bank{animation:sail var(--seconds,65s) linear infinite;animation-direction:var(--dir,reverse);animation-play-state:var(--play,running)}
.precip{color:#c3e3ff}
.day .precip{color:#346593}
.day[data-night=true] .precip{color:#bddfff}
.slant{transform:skewX(var(--slope,0deg));transform-origin:200px 70px;transition:transform 1.5s}
.far{opacity:.6;--distance:60px;--fall:.53s}
.near{--distance:84px;--fall:.39s}
.rain{animation:shower var(--fall) linear infinite}
.snow{animation-duration:3.8s}
.bolt{animation:thunder 6s ease infinite;filter:drop-shadow(0 0 5px #ffecad)}
.breeze{stroke-dasharray:50 100;animation:gust 3s linear infinite;opacity:.5}
.fog{opacity:.45;filter:blur(6px);animation:drift 9s ease-in-out infinite alternate}
@keyframes solar-spin{to{transform:rotate(360deg)}}
@keyframes sail{to{transform:translateX(-560px)}}
@keyframes drift{from{transform:translateX(-11px)}to{transform:translateX(10px)}}
@keyframes glimmer{from{opacity:.62}to{opacity:1}}
@keyframes shower{to{transform:translateY(var(--distance))}}
@keyframes thunder{0%,55%,100%{opacity:0}60%,67%{opacity:1}}
@keyframes gust{to{stroke-dashoffset:-150}}
@media(prefers-reduced-motion:reduce){.sky *,.mini-sky *{animation:none!important;transition:none!important}}
.live-actions{margin:0 3.5cqw 3.5cqw;display:flex;align-items:stretch;gap:2cqw}
.live-actions .hist-toggle{margin:0;flex:1}
.live-actions .weather-info{height:auto;justify-content:center;align-items:center;font-size:3.3cqw;font-weight:550;text-align:center;flex:1.55;overflow-wrap:anywhere;line-height:1.3}
.live-actions .weather-info[hidden]+.hist-toggle{flex:1}
`;

const house=`<svg class="house" viewBox="0 0 1536 1024" fill="none" stroke-linejoin="round" aria-hidden="true">
 <defs>
  <linearGradient id="vs-facade" x2=".76" y2="1">
   <stop stop-color="var(--lit)"/><stop offset="1" stop-color="var(--face)"/>
  </linearGradient>
  <linearGradient id="vs-wall" x2="0" y2="1">
   <stop stop-color="var(--shade)"/><stop offset=".48" stop-color="var(--face)"/><stop offset="1" stop-color="var(--shade)"/>
  </linearGradient>
  <linearGradient id="vs-slope" x1="0" y1="0" x2=".8" y2="1">
   <stop stop-color="var(--lit)"/><stop offset="1" stop-color="var(--shade)"/>
  </linearGradient>
  <linearGradient id="vs-cell" x2=".9" y2="1">
   <stop stop-color="#142f48"/><stop offset=".56" stop-color="#21616d"/><stop offset="1" stop-color="#143649"/>
  </linearGradient>
  <linearGradient id="vs-glint" x1=".2" y1="0" x2=".75" y2=".6">
   <stop stop-color="#dcffff" stop-opacity=".04"/><stop offset=".44" stop-color="#dcffff" stop-opacity=".34"/>
   <stop offset=".45" stop-color="#bfffff" stop-opacity=".17"/><stop offset="1" stop-color="#dcffff" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="vs-eave" x2="0" y2="1">
   <stop stop-color="#122235" stop-opacity=".5"/><stop offset="1" stop-color="#122235" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="vs-pane" x2=".3" y2="1">
   <stop stop-color="var(--glass)"/><stop offset="1" stop-color="var(--room)"/>
  </linearGradient>
  <radialGradient id="vs-light" cx=".62" cy=".72" r=".74">
   <stop stop-color="#fff5c8"/><stop offset=".52" stop-color="#ffd698" stop-opacity=".58"/><stop offset="1" stop-color="#ffb965" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="vs-ground">
   <stop stop-color="#0b1c2a" stop-opacity=".56"/><stop offset=".76" stop-color="#102435" stop-opacity=".25"/><stop offset="1" stop-color="#102435" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="vs-inv" x2=".85" y2="1">
   <stop stop-color="#fff"/><stop offset=".63" stop-color="#eff4f7"/><stop offset="1" stop-color="#ccd6df"/>
  </linearGradient>
  <pattern id="vs-laths" patternUnits="userSpaceOnUse" width="21" height="24">
   <path d="M1 0V24" stroke="#1b314b" stroke-opacity=".14" stroke-width="2"/>
   <path d="M3 0V24" stroke="white" stroke-opacity=".19" stroke-width="2"/>
  </pattern>
  <pattern id="vs-pvgrid" patternUnits="userSpaceOnUse" width="31" height="24" patternTransform="skewX(-7)">
   <path d="M0 24V0H31" stroke="#a8f3fa" stroke-opacity=".32" stroke-width="2"/>
  </pattern>
  <clipPath id="vs-panels"><path d="M231 282H868L902 477H177Z"/></clipPath>
  <filter id="vs-blur" x="-60%" y="-90%" width="220%" height="280%"><feGaussianBlur stdDeviation="13"/></filter>
 </defs>
 <ellipse cx="772" cy="889" rx="765" ry="76" fill="url(#vs-ground)"/>
 <path d="M116 880H1414L1485 905H69Z" fill="#152536" opacity=".25" filter="url(#vs-blur)"/>
 <path d="M116 499H930V885H116Z" fill="url(#vs-wall)"/>
 <path d="M116 499H930V885H116Z" fill="url(#vs-laths)" opacity=".55"/>
 <path d="M116 516H918V622H116Z" fill="url(#vs-eave)"/>
 <path d="M759 515H917V885H841Z" fill="#1e3346" opacity=".12"/>
 <path d="M116 864H931V885H116Z" fill="#1c2f42" opacity=".23"/>
 <path d="M87 516L175 247H1100L889 526H87Z" fill="url(#vs-slope)"/>
 <path d="M87 516H913V537H87Z" fill="var(--shade)"/>
 <path d="M87 515H901" stroke="var(--lit)" stroke-width="9"/>
 <path d="M87 525H900" stroke="#213545" stroke-width="4" opacity=".39"/>
 <path d="M172 256H1094" stroke="var(--lit)" stroke-width="12"/>
 <path d="M221 296H886L914 493H155Z" fill="#122332" opacity=".45" filter="url(#vs-blur)"/>
 <path d="M223 277H875L912 493H166Z" fill="#162838"/>
 <path d="M231 282H868L902 477H177Z" fill="url(#vs-cell)" stroke="#648c9e" stroke-width="5"/>
 <g clip-path="url(#vs-panels)">
  <rect x="163" y="270" width="760" height="225" fill="url(#vs-pvgrid)"/>
  <path d="M191 374H897M358 274L319 483M487 274L463 483M614 274L609 483M740 274L758 483" stroke="#92bfcd" stroke-width="5" opacity=".72"/>
  <path d="M191 378H897M362 274L323 483M491 274L467 483M618 274L613 483M744 274L762 483" stroke="#0a222e" stroke-width="5"/>
  <rect x="150" y="271" width="780" height="220" fill="url(#vs-glint)"/>
 </g>
 <path d="M862 509L901 497V886L862 874Z" fill="var(--shade)"/>
 <path d="M862 509L901 497V886L862 874Z" fill="#102535" opacity=".35"/>
 <path d="M901 884V512L1167 191L1414 509V884Z" fill="url(#vs-facade)"/>
 <path d="M901 884V512L1167 191L1414 509V884Z" fill="url(#vs-laths)"/>
 <path d="M901 517L1167 202L1414 498V554L1167 273L901 582Z" fill="#10283e" opacity=".2"/>
 <path d="M883 521L1167 173L1451 511L1430 532L1167 214L903 535Z" fill="var(--lit)"/>
 <path d="M876 515L1167 166L1457 510" stroke="#233d52" stroke-width="16"/>
 <path d="M883 511L1167 173L1450 507" stroke="#90a5b2" stroke-width="5"/>
 <path d="M901 861H1414V884H901Z" fill="#193146" opacity=".18"/>
 <rect x="1083" y="386" width="166" height="122" fill="var(--shade)"/>
 <rect x="1092" y="396" width="151" height="105" fill="url(#vs-pane)" stroke="#445363" stroke-width="5"/>
 <path d="M1096 400H1211L1139 497H1096Z" fill="white" opacity=".13"/>
 <path d="M1166 396V501" stroke="#425163" stroke-width="5"/>
 <path d="M1072 510H1258" stroke="var(--lit)" stroke-width="10"/>
 <path d="M999 566H1325V851H999Z" fill="var(--shade)"/>
 <path d="M999 566H1325L1299 603H1026V835L999 851Z" fill="#1d374d" opacity=".38"/>
 <rect x="1026" y="600" width="274" height="230" fill="url(#vs-pane)"/>
 <rect x="1026" y="600" width="274" height="230" fill="url(#vs-light)" opacity="var(--glow)"/>
 <path d="M1030 604H1198L1046 826H1030Z" fill="white" opacity=".11"/>
 <path d="M1030 604H1296V826H1030ZM1163 604V826" stroke="#344754" stroke-width="8"/>
 <path d="M989 836H1329L1358 894H963Z" fill="var(--lit)"/>
 <path d="M989 845H1331M979 868H1343M965 893H1356" stroke="var(--shade)" stroke-width="14"/>
 <rect x="457" y="640" width="124" height="114" rx="25" fill="#0b1927" opacity=".45" filter="url(#vs-blur)"/>
 <rect x="463" y="630" width="117" height="113" rx="23" fill="#8b9db0"/>
 <rect x="463" y="625" width="117" height="110" rx="23" fill="url(#vs-inv)" stroke="#f4fbff" stroke-width="3"/>
 <rect x="496" y="662" width="51" height="18" rx="9" fill="#253544"/>
 <circle cx="534" cy="671" r="5" fill="#58edb0"/>
</svg>`;
// Coordinates use the original 1536 by 1024 illustration. Paths start at their power source.
const paths={
 solar:'M522 476V624',
 grid_import:'M397 1024V843Q397 818 422 818H477Q502 818 502 793V739',
 grid_export:'M544 739V815Q544 841 570 841H846Q876 841 876 871V899Q876 931 908 931H1107Q1139 931 1139 963V1024',
 load:'M580 678H997',
 battery:'M462 678H324',
 extra:'M807 678V601Q807 578 784 578H752'
};
const miniWire=(name,d)=>`<path class="mini-line mini-${name}" d="${d}"/><path class="mini-pulse" d="${d}"/>`;
// Reuse the full silhouette. Omit fine patterns that alias on small screens.
const compactHouse=house.replace('class="house"','class="mini-house"')
 .replaceAll('vs-','vsm-')
 .replace(/<[^<>]+fill="url\(#vsm-(?:laths|pvgrid)\)"[^<>]*\/>/g,'')
 .replace('</svg>',miniWire('pv',paths.solar)+miniWire('use',paths.load)
   +miniWire('import',paths.grid_import)+miniWire('export',paths.grid_export)+'</svg>');
const ui={
 ro:{tab:'Aspect',language:'Limbă',size:'Dimensiune',small:'Mică',medium:'Medie',large:'Mare',compact:'Vedere compactă',expand:'Extinde',fold:'Restrânge',classic:'Clasic',name:'Titlu în modul compact',defaultName:'Energie solară'},
 en:{tab:'Appearance',language:'Language',size:'Size',small:'Small',medium:'Medium',large:'Large',compact:'Compact view',expand:'Expand',fold:'Collapse',classic:'Classic',name:'Compact title',defaultName:'Solar power'}
};
const looks=['vantis','classic','auto','light','dark','noctis'];
function getLook(c,h){
 const selection=c.appearance??c.theme;
 if(looks.includes(selection)&&selection!=='auto'&&selection!=='classic')return selection;
 const themes=h.themes||{};
 if(selection==='classic')return themes.darkMode?'dark':'light';
 const name=h.selectedTheme?.theme||h.selectedTheme?.name||(themes.darkMode&&themes.default_dark_theme)||themes.default_theme;
 if(/noctis/i.test(String(name)))return 'noctis';
 return themes.darkMode?'dark':'light';
}
const pathClass=k=>k==='grid_import'?'blue':k==='load'||k==='extra'?'amber':'green';
const wire=k=>`<g class="${pathClass(k)}"><path d="${paths[k]}"/><path d="${paths[k]}" visibility="hidden"/></g>`;
const pack=`<rect x="176" y="602" width="148" height="270" rx="24" fill="#fafbfd" stroke="#d7dbe0" stroke-width="4" style="filter:drop-shadow(0px 8px 9px #25344d25)"/><rect x="220" y="638" width="60" height="17" rx="8" fill="#485464"/><path stroke="#d8dfe8" stroke-width="3" d="M183 733H318M183 807H318"/>`;
const device=`<rect x="670" y="540" width="84" height="76" rx="18" fill="white" stroke="#e1e3e7" stroke-width="4"/><path d="M717 551L694 582H710L706 603L731 570H715Z" fill="#d08a31"/>`;
const language=(h,c)=>['en','ro'].includes(c.language)?c.language:/^ro([-_]|$)/i.test(h?.language||h?.locale?.language||'')?'ro':'en';
const strings={
 ro:{weather:'Vreme',sun:'Soare',appearance:'Temă',auto:'Automat',light:'Luminoasă',dark:'Întunecată',noctis:'Noctis',mode:'Mod de calcul',direct:'Direct',calculated:'Calculat',solar_to_load:'Din panouri spre casă',calcHint:'Fără baterie. Alege puterea consumată direct din panouri, importul și exportul în W sau kW. Consumatorul suplimentar nu se adună la total.',conflict:'Verifică bateria',title:'Flux de energie',solar:'Producție',load:'Consum',grid_import:'Din rețea',grid_export:'Livrat în rețea',extra:'Consumator',battery:'Baterie',battery_soc:'Nivel baterie (%)',extra_name:'Nume consumator',extra_icon:'Pictogramă consumator',invert_battery:'Putere pozitivă la descărcare',optional:'Opțional',charge:'Încarcă',discharge:'Descarcă',idle:'Repaus',missing:'Fără date',setup:'Alege senzorii',imp:'↙ Import net',exp:'↗ Export net',balanced:'În echilibru',hint:'Alege senzori de putere în W sau kW. Pentru baterie, valorile pozitive indică încărcarea dacă nu inversezi semnul.'},
 en:{weather:'Weather',sun:'Sun',appearance:'Theme',auto:'Automatic',light:'Light',dark:'Dark',noctis:'Noctis',mode:'Power calculation',direct:'Direct',calculated:'Calculated',solar_to_load:'Solar to home',calcHint:'For systems without a battery. Select solar power used directly at home, grid import and export in W or kW. Appliance power is already included.',conflict:'Check battery',title:'Energy flow',solar:'Production',load:'Consumption',grid_import:'Grid import',grid_export:'Grid export',extra:'Appliance',battery:'Battery',battery_soc:'Battery level (%)',extra_name:'Appliance name',extra_icon:'Appliance icon',invert_battery:'Positive power means discharging',optional:'Optional',charge:'Charging',discharge:'Discharging',idle:'Idle',missing:'No data',setup:'Select sensors',imp:'↙ Net import',exp:'↗ Net export',balanced:'Balanced',hint:'Choose power sensors in W or kW. Positive battery values mean charging unless you reverse the sign.'}
};
const main=['solar','grid_import','load','grid_export'];
const calculated=c=>c.mode==='calculated'||(!c.mode&&!!c.solar_to_load);
const inputs=c=>calculated(c)?['solar_to_load','grid_import','grid_export']:main;
const invText={
 ro:{general:'General',title:'Invertor',status:'Stare',temperature:'Temperatură',efficiency:'Eficiență',frequency:'Frecvență',phase:'Tensiune pe fază',pair:'Tensiune între faze',current:'Intensitatea curentului',hint:'Alege senzorii disponibili. Toate câmpurile sunt opționale. Apasă invertorul de pe casă pentru a vedea valorile.',empty:'Deschide editorul cardului și alege senzorii în fila Invertor.',back:'Acum'},
 en:{general:'General',title:'Inverter',status:'Status',temperature:'Temperature',efficiency:'Efficiency',frequency:'Frequency',phase:'Phase voltage',pair:'Line-to-line voltage',current:'Phase current',hint:'Choose available sensors. All fields are optional. Tap the inverter on the house to see readings.',empty:'Open the card editor and select sensors in the Inverter tab.',back:'Live'}
};
const invGroups=[
 ['',['status','temperature','efficiency','frequency']],
 ['phase',['voltage_a','voltage_b','voltage_c']],
 ['pair',['voltage_ab','voltage_bc','voltage_ca']],
 ['current',['current_a','current_b','current_c']]
];
const invFields=invGroups.flatMap(([,keys])=>keys);
function invLabel(t,key,full=false){
 if(t[key])return t[key];
 const phase=key.split('_')[1].toUpperCase().split('').join('–');
 return full?t[invGroups.find(([,keys])=>keys.includes(key))[0]]+' · '+phase:phase;
}
const invCss=`
.scene button.inv-open{position:absolute;left:33.9518%;top:66.5527%;transform:translate(-50%,-50%);width:max(44px,13cqw);height:max(44px,13cqw);padding:0;border:0;background:transparent;box-shadow:none;display:grid;place-items:center;touch-action:manipulation}
.inv-open:focus-visible::before,.inv-open:active::before{content:'';position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:7.6172cqw;height:7.3568cqw;border-radius:1.69cqw;box-shadow:0 0 0 .45cqw var(--accent,#145cb8);pointer-events:none}
.inverter{padding:4cqw 3.5cqw;min-height:84cqw;--dim:#485e73}
.night .inverter{--dim:var(--muted)}
.inv-top{display:grid;align-items:center;grid-template-columns:1fr auto 1fr;margin-bottom:4cqw}
.inv-top b{font-size:5.1cqw;letter-spacing:-.16cqw}
.inv-top button{justify-self:start;height:auto;padding:2.5cqw 3.5cqw;min-height:10cqw;justify-content:center;font-weight:550}
.inv-group h3{margin:4.5cqw 0 1.8cqw 1cqw;color:var(--dim);font:550 3.7cqw system-ui}
.inv-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(29%,1fr));gap:2cqw}
.inv-grid button{height:auto;min-height:18cqw;min-width:0;gap:1.5cqw;justify-content:center}
.inv-grid button span{font-size:3.3cqw;color:var(--dim);overflow-wrap:anywhere;max-width:100%}
.inv-grid button b{font-size:4.45cqw;letter-spacing:-.15cqw;line-height:1.25;overflow-wrap:anywhere;max-width:100%;font-variant-numeric:tabular-nums}
.inv-grid .inv-status{grid-column:1/-1;min-height:13cqw;flex-direction:row;align-items:center;justify-content:space-between}
.inv-status b{color:var(--accent,#185ea7);text-align:right}
.inv-grid button[data-missing=true] b{color:var(--dim)}
.inv-empty{margin:12cqw 3cqw;text-align:center;line-height:1.6;color:var(--dim)}
`;
function invHTML(t,keys){
 const parts=invGroups.map(([group,fields])=>{
  const items=fields.filter(k=>keys.includes(k));
  if(!items.length)return '';
  return `<div class="inv-group">${group?`<h3>${t[group]}</h3>`:''}
   <div class="inv-grid">${items.map(k=>`<button type="button" class="inv-${k}"><span>${invLabel(t,k)}</span><b>—</b></button>`).join('')}</div></div>`;
 }).join('');
 return `<section class="inverter" hidden><div class="inv-top"><button type="button" class="inv-back">‹ ${t.back}</button><b>${t.title}</b></div>${parts||`<p class="inv-empty">${t.empty}</p>`}</section>`;
}
const invEditorHTML=`<style>
 [hidden]{display:none!important}
 .tabs{display:flex;gap:4px;border-bottom:1px solid var(--divider-color,#aaa5);margin:8px 0}
 .tabs button{flex:1;background:none;color:var(--secondary-text-color);border:0;border-bottom:3px solid transparent;padding:12px 4px;cursor:pointer;font:inherit;font-weight:500}
 .tabs button[aria-selected=true]{border-color:var(--primary-color);color:var(--primary-color)}
 p{font-size:14px;line-height:1.45;color:var(--secondary-text-color)}
 </style><div class="tabs" role="tablist">
 <button type="button" id="general" role="tab" aria-controls="general-pane"></button>
 <button type="button" id="style" role="tab" aria-controls="style-pane"></button>
 <button type="button" id="inv" role="tab" aria-controls="inv-pane"></button></div>
 <div id="general-pane" role="tabpanel" aria-labelledby="general"><p></p><ha-form></ha-form></div>
 <div id="style-pane" role="tabpanel" aria-labelledby="style" hidden><ha-form></ha-form></div>
 <div id="inv-pane" role="tabpanel" aria-labelledby="inv" hidden><p></p><ha-form></ha-form></div>
 <small>Vantis Solar Flow Card · v1.9.4</small>`;
class FluxEditor extends HTMLElement {
 constructor(){
  super();this.attachShadow({mode:'open'});
  this.shadowRoot.innerHTML=invEditorHTML;
  const q=sel=>this.shadowRoot.querySelector(sel);
  this.invForm=q('#inv-pane ha-form');
  const tabs=['general','style','inv'];
  this.styleForm=q('#style-pane ha-form');
  this.styleForm.addEventListener('value-changed',e=>{
   const config={...this.config,...e.detail.value};
   if(!config.name)delete config.name;
   this.setConfig(config);
   this.dispatchEvent(new CustomEvent('config-changed',{detail:{config},bubbles:true,composed:true}));
  });
  const activate=(active,focus=false)=>{
   for(const id of tabs){
    const b=q('#'+id),selected=id===active;
    b.setAttribute('aria-selected',String(selected));
    b.tabIndex=selected?0:-1;
    q('#'+id+'-pane').hidden=!selected;
    if(focus&&selected)b.focus();
   }
  };
  for(const id of tabs){
   const b=q('#'+id);
   b.onclick=()=>activate(id);
   b.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    e.preventDefault();
    activate(e.key==='Home'?'general':e.key==='End'?'inv':tabs[(tabs.indexOf(id)+(e.key==='ArrowRight'?1:2))%3],true);
   };
  }
  activate('general');
  this.invForm.addEventListener('value-changed',e=>{
   const config={...this.config},inverter={};
   for(const k of invFields)if(e.detail.value[k])inverter[k]=e.detail.value[k];
   if(Object.keys(inverter).length)config.inverter=inverter;
   else delete config.inverter;
   this.setConfig(config);
   this.dispatchEvent(new CustomEvent('config-changed',{detail:{config},bubbles:true,composed:true}));
  });

  this.form=this.shadowRoot.querySelector('ha-form');
  this.form.addEventListener('value-changed',e=>{
   const config={...this.config,...e.detail.value};
   for(const field of this.form.schema){
    const key=field.name;
    if(e.detail.value[key]==null||e.detail.value[key]==='')delete config[key];
   }
   if(calculated(config)){
    for(const key of ['solar','load','battery','battery_soc','invert_battery'])delete config[key];
   }else delete config.solar_to_load;
   this.setConfig(config);
   this.dispatchEvent(new CustomEvent('config-changed',{detail:{config},bubbles:true,composed:true}));
  });
 }
 setConfig(config){this.config=config;this.render()}
 set hass(h){this.h=h;this.render()}
 render(){
  if(!this.h||!this.config)return;
  const lang=language(this.h,this.config),t=strings[lang],f=this.form;
  f.hass=this.h;
  this.invForm.hass=this.h;
  this.styleForm.hass=this.h;
  if(this.langKey!==lang){
   const labels={...t,...ui[lang],vantis:'Vantis',ro:'Română',en:'English'};
   this.shadowRoot.querySelector('#style').textContent=labels.tab;
   this.styleForm.computeLabel=({name})=>labels[name];
   const select=(name,opts)=>({name,selector:{select:{mode:'dropdown',options:opts.map(value=>({value,label:labels[value]}))}}});
   this.styleForm.schema=[select('appearance',looks),select('size',['small','medium','large']),
    select('language',['auto','ro','en']),{name:'compact',selector:{boolean:{}}},{name:'name',selector:{text:{}}}];
   const inv=invText[lang];
   this.shadowRoot.querySelector('#general').textContent=lang==='ro'?'Entități':'Entities';
   this.shadowRoot.querySelector('#inv').textContent=inv.title;
   this.shadowRoot.querySelector('#inv-pane p').textContent=inv.hint;
   this.invForm.computeLabel=({name})=>invLabel(inv,name,true);
   this.invForm.schema=invFields.map(name=>({name,selector:{entity:name==='status'?{}:{domain:'sensor'}}}));
  }
  const calc=calculated(this.config),mode=calc?'calculated':'direct';
  if(this.langKey!==lang||this.mode!==mode){
   this.langKey=lang;
   this.mode=mode;
   const required=inputs(this.config);
   this.shadowRoot.querySelector('p').textContent=calc?t.calcHint:t.hint;
   f.computeLabel=({name})=>t[name]+(name==='mode'||required.includes(name)?'':' · '+t.optional);
   const fields=[...required,...(calc?[]:['battery','battery_soc','invert_battery']),'extra','extra_name','extra_icon'];
   f.schema=[

    {name:'mode',required:true,selector:{select:{mode:'dropdown',options:['direct','calculated'].map(value=>({value,label:t[value]}))}}},
    ...['weather','sun'].map(name=>({name,selector:{entity:{domain:name}}})),
    ...fields.map(name=>({
     name,required:required.includes(name),selector:name==='invert_battery'?{boolean:{}}:name==='extra_name'?{text:{}}:name==='extra_icon'?{icon:{}}:{entity:{domain:'sensor'}}
    }))
   ];
  }
  if(this.formConfig!==this.config){
   this.formConfig=this.config;
   this.invForm.data={...this.config.inverter};
   const {inverter,...general}=this.config;
   f.data={...general,mode};
   this.styleForm.data={appearance:general.appearance??general.theme??'auto',size:general.size||'medium',
    language:general.language||'auto',compact:!!general.compact,name:general.name||''};
  }
 }
}
const historyText={
 ro:{open:'Istoric',back:'Acum',date:'Alege data',today:'Azi',prev:'Ziua anterioară',next:'Ziua următoare',loading:'Se încarcă…',empty:'Nu sunt statistici pentru această zi.',error:'Nu am putut citi datele din Energie.',setup:'Configurează sursele în tabloul Energie.',retry:'Reîncarcă',devices:'Consumatori',charge:'Încărcare',discharge:'Descărcare',cost:'Cost import',income:'Venit export',fixed:'Cost fix',hint:'Selectează un total pentru graficul orar.',partial:'Date parțiale. Unele ore lipsesc.',delay:'Statisticile de azi pot avea întârziere.',hour:'Ora',energy:'Energie',water:'Apă',heat:'Încălzire',expense:'Cost',other:'Alte resurse'},
 en:{open:'History',back:'Live',date:'Choose date',today:'Today',prev:'Previous day',next:'Next day',loading:'Loading…',empty:'No statistics for this day.',error:'Could not read the Energy dashboard.',setup:'Set up sources in the Energy dashboard.',retry:'Refresh',devices:'Devices',charge:'Charging',discharge:'Discharging',cost:'Import cost',income:'Export earnings',fixed:'Fixed cost',hint:'Select a total for its hourly chart.',partial:'Partial data. Some hours are missing.',delay:'Today’s statistics may be delayed.',hour:'Hour',energy:'Energy',water:'Water',heat:'Heating',expense:'Cost',other:'Other resources'}
};
const HOUR=3600000;
const shiftDate=(day,n)=>new Date(Date.parse(day+'T00:00:00Z')+n*24*HOUR).toISOString().slice(0,10);
function calendar(zone){
 const fmt=new Intl.DateTimeFormat('sv-SE',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'});
 const day=ms=>fmt.format(ms);
 // Locate local midnight independently for each boundary, including DST days.
 const midnight=d=>{
  const noon=Date.parse(d+'T12:00:00Z');
  let lo=noon-30*HOUR,hi=noon+18*HOUR;
  while(hi-lo>1){const mid=Math.floor((lo+hi)/2);if(day(mid)<d)lo=mid;else hi=mid}
  return hi;
 };
 return {day,midnight,zone};
}
function energyPlan(p,info={}){
 const ids={},devices=new Map(),other=new Map();
 function resourceItem(s,kind){
  const id=s.stat_energy_from||s.stat_consumption;
  if(!id||!['water','heat'].includes(kind))return;
  other.set(id,{kind,name:s.name});
  const cost=s.stat_cost||info.cost_sensors?.[id];
  if(cost)other.set(cost,{kind,name:s.name,cost:true});
 }
 function add(k,id){if(typeof id==='string'&&id)(ids[k]??=new Set()).add(id)}
 function meter(s){
  add('grid_import',s.stat_energy_from);add('grid_export',s.stat_energy_to);
  add('cost',s.stat_cost||info.cost_sensors?.[s.stat_energy_from]);
  add('income',s.stat_compensation||info.cost_sensors?.[s.stat_energy_to]);
 }
 for(const s of p.sources?.length?p.sources:p.energy_sources||[]){
  if(s.resource==='gas'||s.type==='gas')continue;
  if((s.resource&&s.resource!=='electricity')||['water','heat'].includes(s.type)){
   resourceItem(s,s.resource||s.type);continue;
  }
  switch(s.type){
   case 'production':case 'solar':add('solar',s.stat_energy_from);break;
   case 'meter':case 'grid':
    meter(s);
    for(const flow of [...(s.flow_from||[]),...(s.flow_to||[])])meter(flow);
    break;
   case 'home':add('load',s.stat_energy_to);break;
   case 'battery':case 'storage':
    add('charge',s.stat_energy_to);add('discharge',s.stat_energy_from);
    for(const id of [s.stat_energy_from_grid,s.stat_energy_from_solar])add('charge',id);
    for(const id of [s.stat_energy_to_home,s.stat_energy_to_grid])add('discharge',id);
    break;
  }
 }
 for(const d of p.devices?.length?p.devices:p.device_consumption||[]){
  if(d.resource==='gas'||d.type==='gas')continue;
  if(d.resource&&d.resource!=='electricity')resourceItem(d,d.resource);
  if((!d.resource||d.resource==='electricity')&&d.stat_consumption)devices.set(d.stat_consumption,d.name);
 }
 for(const f of p.fixed_costs||[])if(f.resource==='electricity')add('fixed',info.fixed_cost_sensors?.[f.id]);
 return {ids,devices,other,all:[...new Set([...Object.values(ids).flatMap(set=>[...set]),...devices.keys(),...other.keys()])]};
}
function historyRows(plan,stats,h,t,from,until){
 const buckets=[];
 const clock=new Intl.DateTimeFormat('en-GB',{timeZone:h.config?.time_zone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
 for(let ms=from;ms<until;ms+=HOUR)buckets.push({ms,label:clock.format(ms)});
 const byId=new Map();
 for(const id of plan.all){
  const values=buckets.map(()=>null);
  for(const entry of stats[id]||[]){
   const i=Math.floor((entry.start-from)/HOUR);
   if(i>=0&&i<values.length&&Number.isFinite(entry.change))values[i]=(values[i]??0)+entry.change;
  }
  byId.set(id,values);
 }
 const series={},rows=[];
 function sum(parts){
  return buckets.map((_,i)=>parts.some(([values])=>values[i]==null)?null:parts.reduce((n,[values,sign])=>n+sign*values[i],0));
 }
 for(const [k,set] of Object.entries(plan.ids))series[k]=sum([...set].map(id=>[byId.get(id),1]));
 if(!series.load&&(series.grid_import||series.solar)){
  const signs={solar:1,grid_import:1,grid_export:-1,charge:-1,discharge:1};
  series.load=sum(Object.entries(signs).filter(([k])=>series[k]).map(([k,sign])=>[series[k],sign])).map(v=>v==null?null:Math.max(0,v));
 }
 function row(key,label,values,unit='kWh',device=false){
  const valid=values.filter(Number.isFinite);
  const total=valid.length?valid.reduce((a,b)=>a+b,0):null;
  rows.push({key,label,values,unit,device,total});
 }
 for(const k of ['solar','load','grid_import','grid_export','charge','discharge','cost','income','fixed']){
  if(series[k])row(k,t[k],series[k],['cost','income','fixed'].includes(k)?h.config?.currency||'':undefined);
 }
 for(const [id,name] of plan.devices)row(id,name||h.states[id]?.attributes?.friendly_name||id,byId.get(id),'kWh',true);
 for(const [id,item] of plan.other){
  const meta=plan.meta?.find(m=>m.statistic_id===id);
  const name=item.name||h.states[id]?.attributes?.friendly_name||meta?.name||id;
  const unit=item.cost?h.config?.currency:meta?.unit_class==='energy'?'kWh':meta?.statistics_unit_of_measurement||meta?.unit_of_measurement||h.states[id]?.attributes?.unit_of_measurement;
  row(id,t[item.kind]+' · '+(item.cost?t.expense+' · ':'')+name,byId.get(id),unit||'');
  rows.at(-1).other=true;
 }
 return {buckets,rows};
}
const histCSS=`
[hidden]{display:none!important}
.hist-toggle,.datebar button,.hist-back,.refresh,.history-row,.bar{height:auto;align-items:center;justify-content:center;flex-direction:row;font-weight:550;font-size:3.55cqw;min-height:10cqw;gap:1.6cqw}
.hist-toggle{width:93%;margin:0 auto 3.5cqw}
.hist-toggle svg,.refresh svg{width:4.7cqw;height:4.7cqw;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round}
.history{padding:4cqw 3.5cqw;--blue:#2269b3;--dim:#475d73}
.night .history{--blue:var(--accent);--dim:var(--muted)}
.history-top,.datebar,.chart-title,.ticks{display:flex;align-items:center;justify-content:space-between;gap:1.5cqw}
.history-top b{font-size:5cqw;letter-spacing:-.15cqw}
.history-top{margin-bottom:3.5cqw}
.datebar input{flex:1;min-width:0;height:11cqw;font:500 3.85cqw system-ui;border:1px solid #879eb54a;border-radius:3cqw;color:inherit;background:#ffffff20;text-align:center;padding:0 1.4cqw}
.datebar button{height:11cqw;min-width:10cqw;font-size:5cqw}
.datebar .today{font-size:3.5cqw}
.datebar button:disabled{opacity:.42}
.history .chart{margin:4cqw 0 2.5cqw;background:#ffffff47;border:1px solid #879eb53a;border-radius:4cqw;padding:3cqw}
.night .chart{background:#0001}
.chart-title{font-size:3.65cqw;overflow-wrap:anywhere}
.chart-title span{white-space:nowrap;font-variant-numeric:tabular-nums}
.bars{display:flex;align-items:stretch;height:29cqw;margin-top:3cqw;background:repeating-linear-gradient(to top,#8397ab38 0 1px,transparent 1px 33.333%)}
.history .bars .bar{flex:1;min-width:0;min-height:0;padding:0 .32cqw;background:transparent;border:0;box-shadow:none;align-items:flex-end;border-radius:0}
.bar span{display:block;width:100%;border-radius:1cqw 1cqw 0 0;background:var(--blue);opacity:.72}
.bar:hover span,.bar:focus span,.bar[aria-pressed=true] span{opacity:1;box-shadow:0 0 0 1px var(--blue)}
.ticks,.history-note,.device-title{color:var(--dim);font-size:3.15cqw;line-height:1.45;margin:1.5cqw 0}
.history-note{margin:2.5cqw 0}
.device-title{grid-column:1/-1;font-weight:600;margin:2cqw 0 0;font-size:3.8cqw}
.hist-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2cqw}
.history .history-row{flex-direction:column;align-items:flex-start;padding:2.7cqw;min-width:0;gap:1cqw}
.history-row span{color:var(--dim);font-size:3.45cqw;overflow-wrap:anywhere;max-width:100%;font-weight:450}
.history-row b{font-size:4.6cqw;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;max-width:100%}
.history .history-row[aria-pressed=true]{border-color:var(--blue);box-shadow:inset 0 0 0 1px var(--blue)}
.history-body{position:relative;display:flow-root;min-height:103cqw}
.history-body[aria-busy="true"] .history-content{visibility:hidden}
.history-loader{display:none;pointer-events:none;position:absolute;inset:4cqw 0 0;overflow:hidden;--base:#7895b62b;--glint:#ffffff70}
.night .history-loader{--base:#99bcdc22;--glint:#c2def52b}
.history-body[aria-busy="true"] .history-loader{display:block}
.history-loader::after{content:'';position:absolute;inset:0;background:linear-gradient(105deg,transparent 28%,var(--glint) 48%,transparent 68%);transform:translateX(-100%);animation:sweep 1.65s ease-in-out infinite}
@keyframes sweep{to{transform:translateX(100%)}}
@media(prefers-reduced-motion:reduce){.history-loader::after{animation:none}}
.skel-plot,.skel-cell{border-radius:4cqw;background:var(--base);padding:3cqw}
.skel-plot{height:47cqw;display:flex;flex-direction:column;justify-content:space-between}
.skel-plot::before,.skel-plot::after,.skel-cell::before,.skel-cell::after,.skel-note{content:'';display:block;background:var(--base);border-radius:2cqw;height:3.3cqw;width:49%}
.skel-plot::after{width:100%;height:2.1cqw}
.skel-bars{height:29cqw;display:flex;align-items:flex-end;gap:1cqw}
.skel-bars span{flex:1;background:var(--base);border-radius:1cqw}
.skel-note{width:70%;margin:3.4cqw 0}
.skel-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:2cqw}
.skel-cell{height:17cqw}
.skel-cell::after{width:73%;height:4.6cqw;margin-top:2cqw}
.history-note{min-height:9.2cqw}
.history-message{position:absolute;inset:0;display:grid;place-items:center;color:var(--dim);text-align:center;padding:6cqw}
.history-message:empty{display:none}
.history-body[aria-busy="true"] .history-message{clip-path:inset(50%);height:1px;width:1px;overflow:hidden;padding:0}
`;
function historyHTML(t){
 const heights=[12,10,9,11,14,20,43,58,51,35,28,40,54,60,44,37,42,58,83,98,79,51,31,20];
 return `<div class="live-actions"><button type="button" class="weather-info" hidden></button><button class="hist-toggle" type="button"><svg viewBox="0 0 24 24"><path d="M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v5l3 2"/></svg>${t.open}</button></div>
 </div><section class="history" hidden>
  <div class="history-top"><button class="hist-back">‹ ${t.back}</button><b>${t.open}</b><button class="refresh" aria-label="${t.retry}"><svg viewBox="0 0 24 24"><path d="M20 9a9 9 0 1 0 0 6M20 3v6h-6"/></svg></button></div>
  <div class="datebar"><button class="prev" aria-label="${t.prev}">‹</button><input type="date" aria-label="${t.date}"><button class="next" aria-label="${t.next}">›</button><button class="today">${t.today}</button></div>
  <div class="history-body" aria-busy="false">
  <div class="history-loader" aria-hidden="true">
   <div class="skel-plot"><div class="skel-bars">${heights.map(v=>`<span style="height:${v}%"></span>`).join('')}</div></div>
   <div class="skel-note"></div><div class="skel-grid"></div>
  </div>
  <div class="history-message" role="status"></div>
  <div class="history-content"><div class="chart" hidden><div class="chart-title"><b></b><span></span></div><div class="bars"></div><div class="ticks"></div></div>
  <div class="history-note" role="status"></div><div class="hist-list"></div></div></div>
 </section>`;
}
class FluxSolar extends HTMLElement {
 static getStubConfig(){return {appearance:'vantis'}}
 static getConfigElement(){return document.createElement('flux-solar-editor')}
 constructor(){super();this.attachShadow({mode:'open'})}
 getCardSize(){
  if(this.cfg?.compact&&!this.expanded)return 2;
  return (this.cfg?.battery||this.cfg?.extra?11:10)+(this.cfg?.size==='small'?-2:this.cfg?.size==='large'?1:0);
 }
 setConfig(c){this.cfg=c;this.langKey=null;this.update()}
 set hass(h){this.h=h;this.update()}
 build(lang){
  const c=this.cfg,t=strings[lang];
  this.langKey=lang;this.last=null;this.compactCondition='';
  this.fmt=new Intl.NumberFormat(lang,{maximumFractionDigits:2});
  this.invFmt=new Intl.NumberFormat(lang,{maximumFractionDigits:4});
  this.invKeys=invFields.filter(k=>typeof c.inverter?.[k]==='string'&&c.inverter[k].trim());
  this.keys=[...main,...['battery','extra'].filter(k=>c[k])];
  const tile=k=>`<button type="button" class="${k}"><span class="row"><i>${icon(k.startsWith('grid')?'grid':k)}</i><em></em></span><strong></strong><label></label></button>`;
  this.shadowRoot.innerHTML=`<style>${css}${histCSS}${invCss}${vantisCSS}${skyCSS}</style><ha-card data-sky="${!!(c.sun||c.weather)}">
   <button type="button" class="mini" aria-expanded="false">
    <span class="mini-landscape" aria-hidden="true">
     ${c.sun||c.weather?'<svg class="mini-sky" viewBox="0 0 400 117" preserveAspectRatio="xMidYMid meet" fill="none" stroke="none"></svg>':''}
     ${compactHouse}
    </span>
    <span class="mini-reading"><span class="mini-name"></span><b class="mini-pv-value"></b></span>
    <span class="mini-reading mini-demand"><span>${t.load}</span><b class="mini-load"></b></span>
    <span class="mini-details"><span class="mini-status"></span><b class="mini-grid-power"></b></span>
   </button><div class="live">
   <main>${c.sun||c.weather?'<svg class="sky" viewBox="0 0 400 154" aria-hidden="true"></svg>':''}<div class="scene">${house}
    <svg class="wire" viewBox="0 0 1536 1024" aria-hidden="true">
     ${this.keys.map(wire).join('')}
     ${c.battery?pack:''}${c.extra?device:''}
    </svg>
    <button class="inv-open" type="button"></button>
   <div class="live-metrics">${tile('solar')}${tile('load')}</div>
   </div></main>
   <div class="stats">${['grid_import','grid_export'].map(tile).join('')}</div>
   <footer>${this.keys.slice(4).map(tile).join('')}</footer>
   <button class="fold" type="button" aria-label="${ui[lang].fold}"><svg width="20" height="20" viewBox="0 0 20 20"><path d="M4 7L10 13L16 7" fill="none" stroke="currentColor" stroke-width="2"/></svg></button>
   ${historyHTML(historyText[lang])}${invHTML(invText[lang],this.invKeys)}</ha-card>`;
  this.q=s=>this.shadowRoot.querySelector(s);
  this.currentLook=null;
  this.skyKey=null;this.skyRefs=null;
  this.initHistory(lang);
  this.initInverter(lang);
  const q=this.q,mini=q('.mini'),fold=q('.fold');
  q('ha-card').setAttribute('data-classic',String((c.appearance??c.theme)==='classic'));
  q('ha-card').setAttribute('data-size',c.size||'medium');
  q('.mini-name').textContent=c.name||t.solar;
  mini.title=ui[lang].expand;
  fold.hidden=!c.compact;
  const expand=(open,focus=true)=>{
   this.expanded=open;
   mini.hidden=!c.compact||open;
   q('.live').hidden=!mini.hidden||this.invOpen||!!this.historyDay;
   if(focus){
    (open?fold:mini).focus();
    this.dispatchEvent(new Event('card-resize',{bubbles:true,composed:true}));
   }
  };
  mini.onclick=()=>expand(true);
  fold.onclick=()=>expand(false);
  q('.live').onkeydown=e=>{
   if(c.compact&&e.key==='Escape'){e.stopPropagation();expand(false)}
  };
  expand(!!c.compact&&!!(this.expanded||this.invOpen||this.historyDay),false);
  this.keys.forEach(k=>{
   const el=this.q('.'+k);
   el.querySelector('label').textContent=k==='extra'&&c.extra_name?c.extra_name:t[k];
   if(k==='extra'&&c.extra_icon){
    const ha=document.createElement('ha-icon');ha.setAttribute('icon',c.extra_icon);
    el.querySelector('i').replaceChildren(ha);
   }
   const derived=calculated(c)&&(k==='solar'||k==='load');
   const id=derived?c.solar_to_load:c[k];
   el.disabled=!id;
   el.title=derived?t.solar_to_load+' + '+t[k==='solar'?'grid_export':'grid_import']:id||t.setup;
   el.onclick=()=>this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:id},bubbles:true,composed:true}));
  });
 }
 updateSky(){
  const c=this.cfg,h=this.h,q=this.q;
  const refs=[h.states[c.sun],h.states[c.weather],h.config?.unit_system?.temperature];
  if(this.skyRefs&&refs.every((r,i)=>r===this.skyRefs[i]))return;
  this.skyRefs=refs;
  const {condition,night,point,text,angle}=skyData(c,h,this.langKey,this.fmt);
  q('ha-card').setAttribute('data-night',String(night));
  const key=[condition,night,!!point].join('/');
  const rebuild=this.skyKey!==key;
  const breeze=windMotion(refs[1]?.attributes);
  this.skyKey=key;
  for(const layer of ['.sky','.mini-sky']){
   const svg=q(layer);
   if(!svg)continue;
   if(rebuild)svg.innerHTML=skyArt(condition,night,!!point,layer.slice(1));
   moveClouds(svg,breeze);
   if(point)svg.querySelector('.sun-orbit').style.transform=`translate(${point[0]}px,${point[1]}px)`;
  }
  const link=q('.weather-info'),t=strings[this.langKey];
  const entityId=text?c.weather:c.sun;
  link.hidden=!text&&!angle;
  link.textContent=text||(angle?t.sun+' · '+angle:'');
  link.title=[text,angle?t.sun+' (az / el) '+angle:''].filter(Boolean).join(' · ');
  link.onclick=()=>this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId},bubbles:true,composed:true}));
  this.compactCondition=text.split(' · ')[0];
 }
 initInverter(lang){
  const q=this.q,t=invText[lang],trigger=q('.inv-open'),back=q('.inv-back');
  this.invRefs=null;
  trigger.setAttribute('aria-label',t.title);
  trigger.title=t.title;
  const toggle=(open,focus=true)=>{
   this.invOpen=open;
   q('.inverter').hidden=!open;
   q('.live').hidden=open||!!this.historyDay;
   if(open)this.updateInverter();
   if(focus)(open?back:trigger).focus();
  };
  trigger.onclick=()=>toggle(true);
  back.onclick=()=>toggle(false);
  q('.inverter').onkeydown=ev=>{if(ev.key==='Escape'){ev.stopPropagation();toggle(false)}};
  for(const key of this.invKeys){
   const el=q('.inv-'+key),entityId=this.cfg.inverter[key];
   el.title=entityId;
   el.onclick=()=>this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId},bubbles:true,composed:true}));
  }
  toggle(!!this.invOpen,false);
 }
 updateInverter(){
  if(!this.invOpen)return;
  const h=this.h;
  const refs=this.invKeys.map(k=>h.states[this.cfg.inverter[k]]);
  this.invKeys.forEach((key,i)=>{
   const state=refs[i];
   if(this.invRefs&&this.invRefs[i]===state)return;
   const el=this.q('.inv-'+key),raw=state?.state;
   const missing=raw==null||raw===''||raw==='unavailable'||raw==='unknown';
   let value='—';
   if(!missing){
    const number=Number(raw);
    const unit=state.attributes?.unit_of_measurement||'';
    const fallback=(key==='status'||!Number.isFinite(number)?raw:this.invFmt.format(number))+(unit?' '+unit:'');
    try{value=h.formatEntityState?.(state)||fallback}catch{value=fallback}
   }
   el.setAttribute('data-missing',String(missing));
   el.querySelector('b').textContent=value;
   el.setAttribute('aria-label',invLabel(invText[this.langKey],key,true)+' · '+value);
  });
  this.invRefs=refs;
 }
 initHistory(lang){
  const q=this.q,t=this.ht={...strings[lang],...historyText[lang]};
  this.requestId=(this.requestId||0)+1;
  this.cal=calendar(this.h.config?.time_zone);
  const input=q('.datebar input');
  q('.hist-toggle').onclick=()=>this.showDay(this.cal.day(Date.now()));
  q('.hist-back').onclick=()=>{
   this.requestId++;
   this.historyDay=null;
   q('.history-body').setAttribute('aria-busy','false');
   q('.history').hidden=true;
   q('.live').hidden=false;
   q('.hist-toggle').focus();
  };
  input.onchange=()=>{if(input.value&&input.value<=input.max)this.showDay(input.value);else input.value=this.historyDay};
  q('.prev').onclick=()=>this.showDay(shiftDate(input.value,-1));
  q('.next').onclick=()=>this.showDay(shiftDate(input.value,1));
  q('.today').onclick=()=>this.showDay(this.cal.day(Date.now()));
  q('.refresh').onclick=()=>this.showDay(this.historyDay);
  if(this.historyDay)this.showDay(this.historyDay);
 }
 async showDay(day){
  const cal=this.cal,h=this.h,t=this.ht,q=this.q,token=++this.requestId;
  const today=cal.day(Date.now());
  if(!day||day>today)day=today;
  const first=!this.historyDay;
  this.expanded=!!this.cfg.compact;
  q('.mini').hidden=true;
  this.historyDay=day;
  q('.live').hidden=true;q('.history').hidden=false;
  const input=q('.datebar input');
  input.max=today;input.value=day;
  q('.next').disabled=day===today;
  if(first)q('.hist-back').focus();
  const body=q('.history-body'),content=q('.history-content'),message=q('.history-message');
  const note=q('.history-note');
  // Keep the existing layout until the last outstanding date request finishes.
  if(first)body.style.minHeight='';
  const height=body.offsetHeight;
  if(height)body.style.minHeight=height+'px';
  const cells=2*Math.ceil(Math.max(103,body.offsetWidth?height/body.offsetWidth*93:103)/19);
  q('.skel-grid').innerHTML='<div class="skel-cell"></div>'.repeat(cells);
  body.setAttribute('aria-busy','true');
  content.inert=true;
  message.textContent=t.loading;
  const empty=text=>{content.hidden=true;message.textContent=text};
  try{
   const [prefs,info]=await Promise.all([h.callWS({type:'energy/get_prefs'}),h.callWS({type:'energy/info'}).catch(()=>({}))]);
   if(token!==this.requestId)return;
   const plan=energyPlan(prefs,info);
   if(!plan.all.length){empty(t.setup);return}
   const start=cal.midnight(day),end=cal.midnight(shiftDate(day,1));
   if(plan.other.size){
    const meta=await h.callWS({type:'recorder/get_statistics_metadata',statistic_ids:[...plan.other.keys()]}).catch(()=>[]);
    plan.meta=Array.isArray(meta)?meta:[];
   }
   if(token!==this.requestId)return;
   const stats=await h.callWS({type:'recorder/statistics_during_period',statistic_ids:plan.all,
    start_time:new Date(start).toISOString(),end_time:new Date(end).toISOString(),
    period:'hour',types:['change'],units:{energy:'kWh'}});
   if(token!==this.requestId)return;
   const {buckets,rows}=historyRows(plan,stats,h,t,start,end);
   const usable=rows.filter(r=>r.total!=null);
   if(!usable.length){empty(t.empty);return}
   const format=(n,unit)=>n==null?'—':this.fmt.format(n)+' '+unit;
   const buttons=[];
   const select=row=>{
    this.chartKey=row.key;
    buttons.forEach(([b,k])=>b.setAttribute('aria-pressed',String(k===row.key)));
    q('.chart').hidden=false;
    const label=q('.chart-title b'),value=q('.chart-title span');
    label.textContent=row.label;value.textContent=format(row.total,row.unit);
    const bars=q('.bars'),ticks=q('.ticks');
    bars.replaceChildren();ticks.replaceChildren();
    const peak=Math.max(.00001,...row.values.map(n=>Math.abs(n||0)));
    const partial=row.values.some((n,i)=>n==null&&buckets[i].ms+HOUR<=Date.now());
    note.textContent=[t.hint,partial?t.partial:'',day===today?t.delay:''].filter(Boolean).join(' ');
    buckets.forEach(({label:hour},i)=>{
     const n=row.values[i],bar=document.createElement('button'),fill=document.createElement('span');
     bar.className='bar';bar.disabled=n==null;bar.title=hour+' · '+format(n,row.unit);
     bar.setAttribute('aria-label',bar.title);
     fill.style.height=n==null?'0':Math.max(1.6,Math.abs(n)/peak*100)+'%';
     bar.append(fill);bars.append(bar);
     bar.onclick=()=>{
      const active=bar.getAttribute('aria-pressed')!=='true';
      for(const b of bars.children)b.setAttribute('aria-pressed','false');
      bar.setAttribute('aria-pressed',String(active));
      label.textContent=active?hour:row.label;
      value.textContent=format(active?n:row.total,row.unit);
     };
     if(i===0||i===buckets.length-1||[6,12,18].includes(i)){
      const tick=document.createElement('span');tick.textContent=hour;ticks.append(tick);
     }
    });
   };
   let devices=false,other=false;
   const list=q('.hist-list');
   list.replaceChildren();
   for(const r of rows){
    if(r.other&&!other){
     const heading=document.createElement('div');heading.className='device-title';
     heading.textContent=t.other;list.append(heading);other=true;
    }
    if(r.device&&!devices){
     const heading=document.createElement('div');heading.className='device-title';
     heading.textContent=t.devices;list.append(heading);devices=true;
    }
    const b=document.createElement('button'),label=document.createElement('span'),value=document.createElement('b');
    b.className='history-row';b.disabled=r.total==null;
    label.textContent=r.label;value.textContent=format(r.total,r.unit);
    b.append(label,value);b.onclick=()=>select(r);list.append(b);buttons.push([b,r.key]);
   }
   select(usable.find(r=>r.key===this.chartKey)||usable.find(r=>r.key==='load')||usable[0]);
   content.hidden=false;
   message.textContent='';
   body.style.minHeight='';
  }catch(e){
   if(token===this.requestId)empty(e?.code==='not_found'?t.setup:t.error);
  }finally{
   if(token===this.requestId){
    content.inert=false;
    body.setAttribute('aria-busy','false');
   }
  }
 }
 update(){
  if(!this.cfg||!this.h)return;
  const lang=language(this.h,this.cfg),t=strings[lang];
  if(this.langKey!==lang)this.build(lang);
  const c=this.cfg,state=k=>this.h.states[c[k]];
  const look=getLook(c,this.h);
  if(this.currentLook!==look){
   const el=this.q('ha-card');
   el.setAttribute('data-look',look);
   el.setAttribute('class',look==='light'?'day':'night');
   this.currentLook=look;
  }
  this.updateInverter();
  if(c.sun||c.weather)this.updateSky();
  const refs=[...this.keys,'battery_soc','solar_to_load','weather'].map(state);
  if(this.last&&refs.every((r,i)=>r===this.last[i]))return;
  this.last=refs;
  const read=k=>{
   const s=state(k),v=Number(s?.state);
   if(!s?.state?.trim()||!Number.isFinite(v))return null;
   const u=(s.attributes?.unit_of_measurement||'').trim().toLowerCase();
   if(k==='battery_soc')return v>=0&&v<=100&&(!u||u==='%')?v:null;
   return u==='w'?v/1000:u==='kw'?v:null;
  };
  const val=Object.fromEntries(this.keys.map(k=>[k,read(k)]));
  const conflict=calculated(c)&&!!c.battery;
  if(calculated(c)){
   const direct=conflict?null:read('solar_to_load');
   const total=grid=>direct==null||grid==null?null:Math.abs(direct)+Math.abs(grid);
   val.solar=total(val.grid_export);
   val.load=total(val.grid_import);
  }
  const soc=read('battery_soc'),a=Math.abs(val.grid_import),b=Math.abs(val.grid_export);
  const warning=conflict?t.conflict:inputs(c).some(k=>!c[k])?t.setup:'';
  const summary=warning||(main.some(k=>val[k]==null)?t.missing:a>b?t.imp:a<b?t.exp:t.balanced);
  this.q('main').setAttribute('aria-label',t.title+' · '+summary);
  const power=n=>n==null?'—':this.fmt.format(Math.abs(n)*(n&&Math.abs(n)<1?1000:1))+(n&&Math.abs(n)<1?' W':' kW');
  const net=val.grid_import==null||val.grid_export==null?null:a-b;
  this.q('ha-card').setAttribute('data-flow',net>0?'in':net<0?'out':'idle');
  this.q('ha-card').setAttribute('data-sun',Math.abs(val.solar)>0?'on':'off');
  // Choose the active direction, then show its meter reading without subtracting the other meter.
  const exporting=net!=null&&net<0;
  const grid=exporting?val.grid_export:val.grid_import;
  const label=warning||(net==null?t.missing:exporting?'Export':'Import');
  const amount=warning?'':net==null?'—':grid===0?'0 W':power(grid);
  this.q('.mini-status').textContent=label;
  this.q('.mini-grid-power').textContent=amount;
  this.q('ha-card').setAttribute('data-demand',Math.abs(val.load)>0?'on':'off');
  for(const [selector,n] of [['.mini-pv-value',val.solar],['.mini-load',val.load]]){
   const el=this.q(selector),reading=power(n),split=reading.lastIndexOf(' ');
   el.textContent=split<0?reading:reading.slice(0,split);
   el.setAttribute('data-long',String(split>5));
   if(split>=0){
    const unit=document.createElement('small');unit.textContent=reading.slice(split);el.append(unit);
   }
  }
  this.q('.mini').setAttribute('aria-label',[ui[lang].expand,c.name,t.solar+' '+power(val.solar),t.load+' '+power(val.load),[label,amount].filter(Boolean).join(' '),this.compactCondition].filter(Boolean).join(' · '));
  const wires=this.shadowRoot.querySelectorAll('.wire g');
  this.keys.forEach((k,i)=>{
   let v=val[k], status=['','↑','→','↓'][i]||'';
   if(k==='battery'){
    if(v!=null&&c.invert_battery)v=-v;
    status=v==null?'':v>0?t.charge:v<0?t.discharge:t.idle;
    this.q('.battery label').textContent=t.battery+(soc!=null?' · '+Math.round(soc)+'%':'');
   }
   const el=this.q('.'+k);
   el.querySelector('em').textContent=i<4&&!v?'':status;
   const n=el.querySelector('strong'),w=v!=null&&Math.abs(v)<1&&v!==0;
   const value=v==null?'—':this.fmt.format(Math.abs(v)*(w?1000:1));
   n.style.fontSize=(k==='solar'||k==='load')?(value.length>6?'4.7cqw':value.length>5?'5.4cqw':''):value.length>5?'4cqw':'';
   n.textContent=value;
   const unit=document.createElement('small');unit.textContent=v==null?'':w?' W':' kW';n.append(unit);
   if(wires[i]){
    const g=wires[i];g.setAttribute('class',pathClass(k)+(v?' active':''));
    g.lastChild.setAttribute('visibility',v?'visible':'hidden');
    g.lastChild.setAttribute('class',k==='battery'&&v<0?'pulse reverse':'pulse');
   }
  });
 }
}
if(!customElements.get('flux-solar')){
 customElements.define('flux-solar-editor',FluxEditor);
 customElements.define('flux-solar',FluxSolar);
 (window.customCards ||= []).push({type:'flux-solar',name:'Vantis Solar Flow Card',preview:true});
}
})();
