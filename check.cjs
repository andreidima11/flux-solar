const assert=require('node:assert/strict');
class Element {
 constructor(){this.nodes={};this.style={};this.lastChild={setAttribute(k,v){this[k]=v}}}
 attachShadow(){this.shadowRoot=new Element()}
 querySelector(s){return this.nodes[s]??=new Element()}
 querySelectorAll(){return this.lines??=Array.from({length:6},()=>new Element())}
 append(n){this.unit=n.textContent}
 setAttribute(k,v){this[k]=v}
 addEventListener(k,f){this[k]=f}
 dispatchEvent(e){this.event=e}
}
global.HTMLElement=Element;global.window={};global.customElements=new Map();customElements.define=customElements.set;
global.document={createElement:k=>new (customElements.get(k)||Element)()};
global.CustomEvent=class{constructor(k,o){this.detail=o.detail}};
require('./flux-solar.js');
const C=customElements.get('flux-solar'), card=new C();
assert.deepEqual(C.getStubConfig(),{appearance:'vantis'});
card.setConfig({}); card.hass={language:'ro',states:{}};
assert.equal(card.q('main')['aria-label'],'Flux de energie · Alege senzorii');
const config={solar:'s',grid_import:'i',grid_export:'e',load:'l',battery:'b',extra:'x'};
const v=(state,u='kW')=>({state:String(state),attributes:{unit_of_measurement:u}});
const states={s:v(1250,'W'),i:v(0),e:v(.1),l:v('unavailable'),b:v(-1)};
card.setConfig(config); card.hass={language:'ro-RO',states};
const value=k=>card.q('.'+k).querySelector('strong').textContent;
assert.equal(value('solar'),'1,25');assert.equal(value('grid_export'),'100');assert.equal(value('load'),'—');
for(const language of ['en','de','fr',undefined]){
 card.hass={language,states};assert.equal(value('solar'),'1.25');
 assert.equal(card.q('.battery').querySelector('em').textContent,'Discharging');
}
card.setConfig({...config,invert_battery:true});assert.equal(card.q('.battery').querySelector('em').textContent,'Charging');
card.setConfig({});assert.equal(card.keys.length,4);
const editor=C.getConfigElement();editor.setConfig({type:'custom:flux-solar'});editor.hass={language:'ro'};
assert.equal(editor.form.computeLabel({name:'solar'}),'Producție');
editor.form['value-changed']({detail:{value:{solar:'sensor.test'}}});
assert.equal(editor.event.detail.config.solar,'sensor.test');
editor.hass={language:'es'};assert.equal(editor.form.computeLabel({name:'solar'}),'Production');
const calc={solar_to_load:'d',grid_import:'i',grid_export:'e',extra:'x'};
card.setConfig(calc);
const show=(d,i,e)=>{card.hass={language:'ro',states:{d,i,e,x:v(500,'W')}}};
show(v(3000,'W'),v(0),v(2));
assert.deepEqual([value('solar'),value('load'),value('extra')],['5','3','500']);
assert.equal(card.q('main')['aria-label'],'Flux de energie · ↗ Export net');
card.q('.load').onclick();assert.equal(card.event.detail.entityId,'d');
const shared={i:v(500,'W'),e:v(0)};
for(const n of [1,2]){
 card.hass={language:'en',states:{...shared,d:v(n)}};
 assert.equal(value('load'),String(n+.5));
}
show(v(0),v(.75),v(0));assert.equal(value('load'),'750');assert.equal(value('solar'),'0');
show(v(2),v('unknown'),v(-1));assert.equal(value('solar'),'3');assert.equal(value('load'),'—');
show(v(2),v(.2),v('unavailable'));assert.equal(value('solar'),'—');assert.equal(value('load'),'2,2');
show(v(2,'kWh'),v(.2),v(1));assert.equal(value('solar'),'—');assert.equal(value('load'),'—');
card.setConfig({...calc,battery:'b'});show(v(3),v(0),v(2));assert.equal(value('solar'),'—');
editor.setConfig(calc);editor.hass={language:'ro'};
assert.equal(editor.form.data.mode,'calculated');
assert.equal(editor.form.computeLabel({name:'solar_to_load'}),'Din panouri spre casă');
assert.deepEqual(editor.form.schema.filter(f=>f.required).map(f=>f.name),['mode','solar_to_load','grid_import','grid_export']);
editor.form['value-changed']({detail:{value:{...calc,mode:'direct'}}});
assert.equal(editor.event.detail.config.solar_to_load,undefined);
assert(editor.form.schema.some(f=>f.name==='battery'));
editor.form['value-changed']({detail:{value:{...config,mode:'calculated'}}});
assert.equal(editor.event.detail.config.battery,undefined);
assert.equal(editor.event.detail.config.grid_import,'i');
console.log('Direct and calculated modes OK');
const lines=card.shadowRoot.lines;
card.setConfig(calc);
show(v(3000,'W'),v(0),v(2));
assert.deepEqual(lines.slice(0,4).map(n=>n.lastChild.visibility),['visible','hidden','visible','visible']);
assert.equal(lines[4].lastChild.visibility,'visible');
show(v(0),v(1250,'W'),v(0));
assert.deepEqual(lines.slice(0,4).map(n=>n.lastChild.visibility),['hidden','visible','visible','hidden']);
card.setConfig(config);
card.hass={language:'ro',states};
assert.equal(lines[4].lastChild.class,'pulse reverse');
card.setConfig({...config,invert_battery:true});
assert.equal(lines[4].lastChild.class,'pulse');
card.setConfig({});
assert(!card.shadowRoot.innerHTML.includes('M462 678H324'));
assert(!card.shadowRoot.innerHTML.includes('M807 678V601'));
assert(card.shadowRoot.innerHTML.includes('id="vs-facade"'));
console.log('Flow visibility, battery direction and optional equipment OK');

assert(!card.shadowRoot.innerHTML.includes('<header>'));
assert(!card.shadowRoot.innerHTML.includes('border-radius:6.5cqw'));
const look=()=>card.q('ha-card')['data-look'];
card.setConfig(calc);
card.hass={language:'ro',states,themes:{darkMode:false}};
assert.equal(look(),'light');
card.hass={language:'ro',states,themes:{darkMode:true}};
assert.equal(look(),'dark');
card.hass={language:'ro',states,themes:{darkMode:true},selectedTheme:{theme:'Noctis'}};
assert.equal(look(),'noctis');
for(const appearance of ['light','dark','noctis']){
 card.setConfig({...calc,appearance});show(v(3),v(0),v(2));
 assert.equal(look(),appearance);assert.equal(value('solar'),'5');
}
assert.equal(editor.styleForm.schema.find(f=>f.name==='appearance').selector.select.options.length,6);
console.log('Themes, live switching, header removal and native corners OK');
Object.assign(Element.prototype,{
 focus(){},getAttribute(k){return this[k]},
 replaceChildren(...nodes){this.children=nodes},
 append(...nodes){(this.children??=[]).push(...nodes);this.unit=nodes[0].textContent}
});
async function historyTest(){
 const prefs={energy_sources:[{type:'solar',stat_energy_from:'sun'},{type:'grid',flow_from:[{stat_energy_from:'buy'}],flow_to:[{stat_energy_to:'sell'}]},{type:'battery',stat_energy_to:'in',stat_energy_from:'out'}],device_consumption:[{stat_consumption:'garage',name:'Magazie'}]};
 prefs.energy_sources.push({type:'gas',stat_energy_from:'old_gas',stat_cost:'old_gas_cost'});
 const values={sun:5,buy:2,sell:1,in:1,out:.5,garage:.3,cash:1.55,tap:.12};
 const hc=new C();hc.setConfig(calc);
 let seen;
 const fake={language:'ro',config:{time_zone:'Europe/Bucharest',currency:'RON'},states,callWS:async req=>{
  if(req.type==='energy/get_prefs')return prefs;
  if(req.type==='energy/info')return {cost_sensors:{buy:'cash'}};
  if(req.type==='recorder/get_statistics_metadata')return [{statistic_id:'tap',statistics_unit_of_measurement:'m³'}];
  assert.equal(req.type,'recorder/statistics_during_period');seen=req;
  return Object.fromEntries(req.statistic_ids.map(k=>[k,[{start:Date.parse(req.start_time),change:values[k]}]]));
 }};
 hc.hass=fake;
 await hc.q('.hist-toggle').onclick();
 assert.equal(hc.historyDay,hc.cal.day(Date.now()));assert(hc.q('.next').disabled);
 const total=()=>hc.q('.chart-title span').textContent;
 assert(!seen.statistic_ids.some(id=>id.includes('gas')));
 assert.equal(total(),'5,5 kWh');
 const getRows=()=>hc.q('.hist-list').children.filter(e=>e.className==='history-row');
 assert.equal(getRows().at(-1).children[0].textContent,'Magazie');
 assert.equal(getRows().at(-2).children[1].textContent,'1,55 RON');
 const bars=()=>hc.q('.bars').children;
 await hc.showDay('2025-03-30');assert.equal(bars().length,23);
 assert.equal(seen.start_time,'2025-03-29T22:00:00.000Z');
 await hc.showDay('2025-10-26');assert.equal(bars().length,25);
 prefs.sources=[{type:'meter',resource:'electricity',stat_energy_from:'buy',stat_energy_to:'sell'},{type:'production',resource:'electricity',stat_energy_from:'sun'},{type:'storage',resource:'electricity',stat_energy_from_solar:'in',stat_energy_to_home:'out'},{type:'meter',resource:'water',stat_energy_from:'tap'}];
 prefs.sources.push({type:'meter',resource:'gas',stat_energy_from:'gas_meter',stat_cost:'gas_cost'});
 prefs.devices=[{resource:'gas',stat_consumption:'gas_device'}];
 prefs.fixed_costs=[{resource:'gas',id:'gas_fixed'}];
 await hc.showDay('2025-02-01');assert(!seen.statistic_ids.some(id=>id.includes('gas')));assert.equal(bars().length,24);assert.equal(total(),'5,5 kWh');assert(seen.statistic_ids.includes('tap'));
 assert.equal(getRows().at(-1).children[1].textContent,'0,12 m³');
 prefs.sources.push({type:'home',stat_energy_to:'home'});values.home=9;
 await hc.showDay('2025-02-02');assert.equal(total(),'9 kWh');
 getRows()[0].onclick();assert.equal(total(),'5 kWh');
 bars()[0].onclick();assert.equal(hc.q('.chart-title b').textContent,'00:00');
 const body=hc.q('.history-body'),content=hc.q('.history-content');
 body.offsetHeight=624;body.offsetWidth=372;
 const rowsBefore=getRows();
 const liveCall=fake.callWS;
 const waiting=[];
 fake.callWS=req=>req.type==='energy/get_prefs'?new Promise(resolve=>waiting.push(resolve)):liveCall(req);
 const stale=hc.showDay('2025-03-01'),current=hc.showDay('2025-03-02');
 assert.equal(body['aria-busy'],'true');
 assert.equal(body.style.minHeight,'624px');
 assert.equal(content.inert,true);
 assert.equal(getRows()[0],rowsBefore[0]);
 assert.equal(hc.q('.chart').hidden,false);
 waiting[0]({});await stale;
 assert.equal(body['aria-busy'],'true');
 waiting[1](prefs);await current;
 assert.equal(body['aria-busy'],'false');
 assert.equal(content.hidden,false);
 assert.equal(content.inert,false);
 assert.equal(hc.historyDay,'2025-03-02');
 assert.equal(hc.q('.history-message').textContent,'');
 const closed=hc.showDay('2025-03-03');
 hc.q('.hist-back').onclick();waiting[2](prefs);await closed;
 assert.equal(body['aria-busy'],'false');
 assert.equal(hc.q('.live').hidden,false);
 fake.callWS=async()=>({});await hc.showDay('2025-02-02');assert.match(hc.q('.history-message').textContent,/Configurează/);
 fake.callWS=async()=>{throw Error()};await hc.showDay('2025-02-02');assert.match(hc.q('.history-message').textContent,/Nu am/);
 assert.equal(content.hidden,true);assert.equal(body['aria-busy'],'false');
 assert.equal(body.style.minHeight,'624px');
 fake.callWS=liveCall;await hc.showDay('2025-02-02');
 assert(!content.hidden);assert.equal(body.style.minHeight,'');
 console.log('Gas excluded, stable loading, stale responses, navigation and error recovery OK');
 console.log('History: modern and legacy preferences, battery balance, billing, hourly selection, date boundaries and errors OK');
}
historyTest().catch(e=>{console.error(e);process.exitCode=1});
const ic=new C(),ie=C.getConfigElement();
const fields=['status','temperature','efficiency','frequency','voltage_a','voltage_b','voltage_c','voltage_ab','voltage_bc','voltage_ca','current_a','current_b','current_c'];
const inverter=Object.fromEntries(fields.map(k=>[k,'sensor.inv_'+k]));
const demoStates={...states};
fields.forEach((k,i)=>demoStates[inverter[k]]=v(i+1.25,k.startsWith('current')?'A':'V'));
demoStates[inverter.status]=v('Running','');
demoStates[inverter.frequency]=v(49.99,'Hz');
const ih={language:'ro',states:demoStates};
ie.setConfig({...calc,appearance:'noctis'});ie.hass=ih;
const iq=sel=>ie.shadowRoot.querySelector(sel);
assert.equal(iq('#inv').textContent,'Invertor');
iq('#inv').onclick();
assert.equal(iq('#inv-pane').hidden,false);assert.equal(iq('#general-pane').hidden,true);
assert.deepEqual(ie.invForm.schema.map(f=>f.name),fields);
ie.invForm['value-changed']({detail:{value:inverter}});
assert.equal(ie.event.detail.config.solar_to_load,'d');
assert.equal(ie.event.detail.config.appearance,'noctis');
iq('#general').onclick();
ie.form['value-changed']({detail:{value:{...calc,mode:'calculated',appearance:'dark'}}});
assert.deepEqual(ie.event.detail.config.inverter,inverter);
ic.setConfig(ie.event.detail.config);ic.hass=ih;
const invValue=k=>ic.q('.inv-'+k).querySelector('b').textContent;
ic.q('.inv-open').onclick();
assert.equal(ic.q('.live').hidden,true);
assert.equal(ic.q('.inverter').hidden,false);
assert.equal(ic.invKeys.length,13);
assert.equal(invValue('status'),'Running');
assert.equal(invValue('frequency'),'49,99 Hz');
assert.equal(invValue('voltage_ca'),'10,25 V');
assert.equal(invValue('current_c'),'13,25 A');
ic.hass={...ih,states:{...demoStates,[inverter.frequency]:v(50.01,'Hz'),[inverter.efficiency]:v('unavailable','%')}};
assert.equal(invValue('frequency'),'50,01 Hz');assert.equal(invValue('efficiency'),'—');
ic.q('.inv-voltage_bc').onclick();assert.equal(ic.event.detail.entityId,inverter.voltage_bc);
ic.hass={...ih,language:'it',formatEntityState:s=>s.state+' formatted'};
assert.equal(ic.q('.inv-open').title,'Inverter');assert.equal(invValue('status'),'Running formatted');
ic.q('.inv-back').onclick();assert.equal(ic.q('.live').hidden,false);
ic.setConfig({...config,inverter:{status:inverter.status}});ic.q('.inv-open').onclick();
assert.deepEqual(ic.invKeys,['status']);
ic.setConfig(calc);assert(ic.shadowRoot.innerHTML.includes('class="inv-empty"'));
ie.invForm['value-changed']({detail:{value:{}}});assert(!ie.event.detail.config.inverter);
console.log('Inverter editor, live values, navigation, localization and partial configuration OK');

const compactCard=new C();
compactCard.setConfig({...calc,compact:true,appearance:'vantis',language:'ro',size:'small',name:'Acasă'});
compactCard.hass={language:'en',states:{d:v(2),i:v(0),e:v(.75)}};
const find=compactCard.q;
assert.equal(find('.mini').hidden,false);
assert.equal(find('.live').hidden,true);
assert.equal(find('.mini-pv-value').textContent+find('.mini-pv-value').unit,'2,75 kW');
assert.equal(find('.mini-name').textContent,'Acasă');
const compactGrid=(label,reading)=>{
 assert.equal(find('.mini-status').textContent,label);
 assert.equal(find('.mini-grid-power').textContent,reading);
 assert(find('.mini')['aria-label'].includes(label+' '+reading));
 assert.doesNotMatch(find('.mini')['aria-label'],/net|°/i);
};
compactGrid('Export','750 W');
assert(!compactCard.shadowRoot.innerHTML.includes('class="balance"'));
assert.equal(find('ha-card')['data-flow'],'out');
assert.equal(find('ha-card')['data-look'],'vantis');
assert.equal(find('ha-card')['data-size'],'small');
assert.equal(compactCard.getCardSize(),2);
find('.mini').onclick();
assert.equal(find('.live').hidden,false);
find('.inv-open').onclick();find('.inv-back').onclick();
assert.equal(find('.live').hidden,false);
find('.live').onkeydown({key:'Escape',stopPropagation(){}});
assert.equal(find('.mini').hidden,false);
compactCard.hass={states:{d:v(0),i:v(1.2),e:v(0)}};
assert.equal(find('ha-card')['data-flow'],'in');
assert.equal(find('ha-card')['data-sun'],'off');
assert.equal(find('.mini-load').textContent+find('.mini-load').unit,'1,2 kW');
compactGrid('Import','1,2 kW');
for(const [i,e,label,reading] of [
 [v(215,'W'),v(0),'Import','215 W'],
 [v(0),v(-1.25),'Export','1,25 kW'],
 [v(1.7),v(.2),'Import','1,7 kW'],
 [v(.1),v(1.25),'Export','1,25 kW'],
 [v(0),v(0),'Import','0 W'],
 [v('unavailable'),v(0),'Fără date','—'],
 [v(0),v('unknown'),'Fără date','—']
]){
 compactCard.hass={states:{d:v(1),i,e}};
 compactGrid(label,reading);
 assert.equal(find('ha-card')['data-flow'],reading==='0 W'||reading==='—'?'idle':label==='Import'?'in':'out');
}
compactCard.setConfig({...config,compact:true,language:'en'});
compactCard.hass={states:{s:v(1),l:v(2.42),i:v(1420,'W'),e:v(0)}};
compactGrid('Import','1.42 kW');
editor.setConfig({...calc,inverter:{status:'s'}});
editor.styleForm['value-changed']({detail:{value:{appearance:'classic',compact:true,language:'en'}}});
assert.equal(editor.event.detail.config.inverter.status,'s');
assert.equal(editor.event.detail.config.solar_to_load,calc.solar_to_load);
assert.equal(editor.event.detail.config.compact,true);
console.log('Compact view, navigation, appearance, net grid power and language overrides OK');

const sk=new C(),skyCfg={...calc,appearance:'vantis',weather:'weather.place',sun:'sun.place'};
const sun=(azimuth,elevation,state='above_horizon')=>({state,attributes:{azimuth,elevation}});
const weather=state=>({state,attributes:{temperature:12.5,temperature_unit:'°C'}});
const skyStates={d:v(1),e:v(.1),i:v(0)};
const updateSky=(s,w,language='ro')=>{sk.hass={language,states:{...skyStates,'sun.place':s,'weather.place':w}}};
sk.setConfig(skyCfg);
updateSky(sun(90,0),weather('partlycloudy'));
const sky=()=>sk.q('.sky').innerHTML;
const pos=()=>sk.q('.sky').querySelector('.sun-orbit').style.transform;
assert.equal(pos(),'translate(36px,79px)');
assert.equal(sk.q('.weather-info').textContent,'Parțial noros · 12,5°C');
sk.q('.weather-info').onclick();
assert.equal(sk.event.detail.entityId,'weather.place');
assert.match(sky(),/cloud c/);
assert.match(sk.q('.mini-sky').innerHTML,/sun-rays/);
updateSky(sun(180,90),weather('sunny'));
assert.equal(pos(),'translate(200px,27px)');
updateSky(sun(270,0),weather('sunny'));
assert.equal(pos(),'translate(364px,79px)');
updateSky(sun(192,-4,'below_horizon'),weather('clear-night'));
assert.match(sky(),/moon/);assert.doesNotMatch(sky(),/sun-core/);
for(const [state,pattern] of Object.entries({rainy:'rain',pouring:'rain',lightning:'bolt','lightning-rainy':'bolt',cloudy:'cloud c',fog:'fog',snowy:'snow','snowy-rainy':'rain',hail:'hail',windy:'breeze','windy-variant':'breeze',exceptional:'cloud c'})){
 updateSky(sun(124,27),weather(state),'it');
 assert(sky().includes(pattern),state);
 assert(sk.q('.weather-info').textContent.includes('12.5°C'));
 assert.doesNotMatch(sk.q('.mini')['aria-label'],/°/);
}
updateSky(sun(null,25),weather('sunny'));
assert.doesNotMatch(sky(),/sun-core/);
updateSky({state:'unavailable'},weather('unavailable'));
assert.equal(sk.q('.weather-info').hidden,true);
assert.equal(sky(),'');
sk.setConfig({...calc,weather:'weather.place'});
updateSky(undefined,weather('rainy'));
assert.match(sky(),/rain/);
sk.setConfig({...calc,sun:'sun.place'});
updateSky(sun(213,34),undefined);
assert.match(sky(),/sun-core/);
sk.q('.weather-info').onclick();
assert.equal(sk.event.detail.entityId,'sun.place');
for(const key of ['sun','weather']){
 const field=editor.form.schema.find(f=>f.name===key);
 assert(!field.required);
 assert.equal(field.selector.entity.domain,key);
 assert(!(key in C.getStubConfig()));
}
console.log('Sun position, night, all 15 conditions, units, missing states and independent optional entities OK');

const gustCard=new C();
gustCard.setConfig(skyCfg);
const gust=(wind_speed,wind_speed_unit,wind_bearing)=>{
 const w=weather('rainy');
 Object.assign(w.attributes,{wind_speed,wind_speed_unit,wind_bearing});
 gustCard.hass={language:'ro',states:{...skyStates,'weather.place':w,'sun.place':sun(123,45)}};
 return gustCard.q('.sky').querySelectorAll('.cloud-bank')[0].style.cssText;
};
const duration=s=>parseFloat(s.split('--seconds:')[1]);
const gentle=gust(5,'km/h',270);
const sheet=gustCard.q('.sky');
assert.match(gentle,/--dir:normal/);
assert.match(sheet.style.cssText,/--slope:-/);
assert(sheet.innerHTML.indexOf('sun-orbit')<sheet.innerHTML.indexOf('cloud-bank'));
assert.match(sheet.innerHTML,/mask="url\(#sky-rain\)"/);
assert.match(gustCard.q('.mini-sky').innerHTML,/mask="url\(#mini-sky-rain\)"/);
const compactSky=gustCard.q('.mini-sky').innerHTML;
const edge=compactSky.indexOf('<g mask="url(#mini-sky-weather)">');
assert(edge>0 && compactSky.indexOf('sun-orbit')>=0 && compactSky.indexOf('sun-orbit')<edge);
assert(compactSky.indexOf('cloud-bank')>edge && compactSky.indexOf('class="precip"')>edge);
assert.match(compactSky,/id="mini-sky-edge"[^>]+x2="384"[^>]*>[^]*?offset="1" stop-color="white" stop-opacity="0"/);
assert.doesNotMatch(sheet.innerHTML,/id="sky-edge"/);
const faster=gust(10,'m/s','E');
assert.match(faster,/--dir:reverse/);
assert(duration(faster)<duration(gentle));
assert.equal(duration(gust(36,'km/h',90)),duration(faster));
assert(Math.abs(duration(gust(10,'mph',90))-duration(gust(16.09344,'km/h',90)))<.001);
assert(Math.abs(duration(gust(10,'kn',90))-duration(gust(18.52,'km/h',90)))<.001);
assert.match(gust(0,'km/h',0),/--play:paused/);
assert.match(gust(undefined,'km/h',0),/--play:running/);
const motion={currentTime:2500,animationName:'sail',effect:{getTiming:()=>({duration:10000,direction:'normal'})}};
sheet.querySelectorAll('.cloud-bank')[0].getAnimations=()=>[motion];
const reversed=gust(26,'km/h',90);
assert(Math.abs(motion.currentTime-duration(reversed)*750)<.01);
for(const appearance of ['light','dark','vantis','classic','noctis','auto']){
 gustCard.setConfig({...skyCfg,appearance});
 assert.match(gustCard.shadowRoot.innerHTML,/class="live-metrics"/);
 assert.doesNotMatch(gustCard.shadowRoot.innerHTML,/\.solar\{[^}]*border-radius:50%/);
}
console.log('Wind units, calm and missing winds, phase on reversal and sky layering OK');

for(const appearance of ['light','dark','vantis','classic','noctis','auto']){
 for(const size of ['small','medium','large']){
  for(const withSky of [false,true]){
   const roofCard=new C();
   roofCard.setConfig({...(withSky?skyCfg:calc),appearance,size,compact:true});
   roofCard.hass={language:'ro',states:{...skyStates,'weather.place':weather('partlycloudy'),'sun.place':sun(126,46)}};
   const compactMarkup=roofCard.shadowRoot.innerHTML.split('<button type="button" class="mini"')[1].split('</button>')[0];
   assert.match(compactMarkup,/class="mini-house"/);
   for(const [name,start,end] of [['import','M397 1024','V739'],['export','M544 739','V1024']]){
    const path=compactMarkup.split('class="mini-line mini-'+name+'" d="')[1].split('"')[0];
    assert(path.startsWith(start)&&path.endsWith(end));
    assert(compactMarkup.includes('<path class="mini-pulse" d="'+path+'"/>'));
   }
   assert.match(compactMarkup,/fill="url\(#vsm-facade\)"/);
   assert.doesNotMatch(compactMarkup,/url\(#vs-|url\(#vsm-laths|url\(#vsm-pvgrid/);
   assert.equal(compactMarkup.includes('class="mini-sky"'),withSky);
   assert.equal(roofCard.q('.mini-name').textContent,'Producție');
   assert.equal(roofCard.q('.mini-pv-value').textContent,'1,1');
   assert.equal(roofCard.q('.mini-load').textContent,'1');
   assert.equal(roofCard.q('ha-card')['data-demand'],'on');
   if(withSky){
    assert.doesNotMatch(compactMarkup,/mini-temp|mini-weather|mini-condition/);
    assert.equal(roofCard.q('.mini-status').textContent,'Export');
    assert.equal(roofCard.q('.mini-grid-power').textContent,'100 W');
    assert.doesNotMatch(roofCard.q('.mini').getAttribute('aria-label'),/°|net/i);
    assert.match(roofCard.q('.mini').getAttribute('aria-label'),/Parțial noros/);
   }
   roofCard.q('.mini').onclick();
   const markup=roofCard.shadowRoot.innerHTML.split('<div class="live">')[1].split('<section class="history"')[0];
   assert(markup.trim().startsWith('<main>'));
   assert.equal(markup.includes('class="sky"'),withSky);
   assert.doesNotMatch(markup,/class="balance"/);
   const mainArea=markup.split('</main>')[0],lower=markup.split('</main>')[1];
   assert.match(mainArea,/class="live-metrics">.*class="solar".*class="load"/);
   assert.doesNotMatch(mainArea,/class="grid_import"|class="grid_export"|class="fold"/);
   assert.match(lower,/class="stats">.*class="grid_import".*class="grid_export"/);
   assert.doesNotMatch(lower,/class="load"/);
   assert.match(lower,/class="fold"/);
   if(withSky)assert.match(roofCard.q('.sky').innerHTML,/id="sky-mist"/);
   roofCard.q('.solar').onclick();assert.equal(roofCard.event.detail.entityId,calc.solar_to_load);
   roofCard.q('.load').onclick();assert.equal(roofCard.event.detail.entityId,calc.solar_to_load);
   roofCard.q('.fold').onclick();assert.equal(roofCard.q('.mini').hidden,false);
  }
 }
}
console.log('Roof readings, grid-only lower row, clear sky and compact controls OK in 36 variants');
