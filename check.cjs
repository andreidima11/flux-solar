const assert=require('node:assert/strict');
class Element {
 constructor(){this.nodes={};this.style={};this.lastChild={setAttribute(){}}}
 attachShadow(){this.shadowRoot=new Element()}
 querySelector(s){return this.nodes[s]??=new Element()}
 querySelectorAll(){return [0,1,2,3].map(()=>new Element())}
 append(n){this.unit=n.textContent}
 setAttribute(){}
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
assert.equal(card.q('header small').textContent,'Alege senzorii');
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
console.log('OK')
