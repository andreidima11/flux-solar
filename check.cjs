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
assert.deepEqual(C.getStubConfig(),{});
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
assert(card.shadowRoot.innerHTML.includes('data:image/webp;base64,'));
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
assert.equal(editor.form.schema.find(f=>f.name==='appearance').selector.select.options.length,4);
console.log('Themes, live switching, header removal and native corners OK');
