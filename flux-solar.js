// Flux solar 1.1.0 • Lovelace • fără dependențe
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
ha-card{display:block;overflow:hidden;border:1px solid #ffffffac;border-radius:7cqw;background:radial-gradient(ellipse at 12% 18%,#ffdbb492,transparent 42%),radial-gradient(ellipse at 90% 86%,#dce4c884,transparent 46%),linear-gradient(140deg,#f6f2ee,#eae2df 65%,#f3edea);color:#262320;font:400 3.4cqw/1.2 system-ui,sans-serif;padding:5cqw;box-shadow:inset 0 1px 5px #fff9,0 6px 22px #4234270e}
header,footer,.row,.hub,i{display:flex;align-items:center}
header{justify-content:space-between;margin:0 0 5cqw;gap:2cqw}
h2{font:600 5.6cqw/1.2 system-ui;letter-spacing:-.24cqw;margin:0;overflow-wrap:anywhere}
small{font-size:3cqw;color:#625b56}
header small{white-space:nowrap;border:1px solid #fff9;background:#ffffff59;padding:1.55cqw 2.5cqw;border-radius:6cqw}
main{position:relative;display:grid;grid-template-columns:32cqw 32cqw;justify-content:space-between;row-gap:11cqw}
button{color:inherit;text-align:left;cursor:pointer;background:#ffffff65;border:1px solid #ffffffad;box-shadow:inset 0 1px 5px #fff7,0 5px 12px #69553c06;border-radius:5cqw;display:flex;flex-direction:column;justify-content:space-between;height:30cqw;padding:3cqw;font:inherit;position:relative;min-width:0}
button:hover{background:#ffffffa8}
button:focus-visible{outline:2px solid #b95408}
i,.hub{justify-content:center;width:8cqw;height:8cqw;border-radius:50%;background:#ffffffa8;box-shadow:0 2px 6px #7351320d}
svg,ha-icon{width:5cqw;height:5cqw;fill:none;stroke:currentColor;stroke-width:1.55;stroke-linejoin:round;stroke-linecap:round;--mdc-icon-size:5cqw}
.row{width:100%;justify-content:space-between}
em{font:500 4cqw system-ui;color:#756c65}
label{pointer-events:none;color:#635c56;white-space:nowrap;overflow:hidden;max-width:100%;text-overflow:ellipsis;font-size:3.25cqw}
strong{font-size:5.4cqw;font-weight:550;letter-spacing:-.23cqw;white-space:nowrap;font-variant-numeric:tabular-nums}
strong small{letter-spacing:0;font-weight:450}
.solar i{background:#ffe0b6}.load i{background:#dee7ce}.battery i{background:#daebc2}
.wire{position:absolute;width:100%;height:100%;stroke-width:.45;stroke:#bfb5ac;overflow:visible}
.active{stroke:#504942}
.pulse{stroke:#ff8520;stroke-width:1.15;stroke-dasharray:1 12;animation:flow 1.8s linear infinite}
.reverse{animation-direction:reverse}
@keyframes flow{to{stroke-dashoffset:-26}}
@media(prefers-reduced-motion:reduce){.pulse{animation:none}}
.hub{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:12cqw;height:12cqw;border-radius:4cqw;background:radial-gradient(#ff7800 25%,#ff912e 46%,#ffddba 68%,white);box-shadow:0 0 5cqw #ffa25066,inset 0 0 1.5cqw white;border:1px solid white}
.hub svg{stroke:white;fill:white}
footer{gap:3cqw;margin-top:4cqw}
footer:empty{display:none}
footer button{flex:1;height:auto;gap:1.5cqw}
footer button:only-child{display:grid;grid-template-columns:1fr auto;column-gap:2cqw}
footer button:only-child strong{grid-column:2;grid-row:1/3;align-self:center}
footer em{font-size:3.1cqw;font-style:normal}
`;
const paths=['M33 15H36Q43 15 43 22V30L45 35.5','M57 15H54Q47 15 47 22V30L45 35.5','M33 56H36Q43 56 43 49V41L45 35.5','M57 56H54Q47 56 47 49V41L45 35.5'];
const language=h=>/^ro([-_]|$)/i.test(h?.language||h?.locale?.language||'')?'ro':'en';
const strings={
 ro:{mode:'Mod de calcul',direct:'Direct',calculated:'Calculat',solar_to_load:'Din panouri spre casă',calcHint:'Fără baterie. Alege puterea consumată direct din panouri, importul și exportul în W sau kW. Consumatorul suplimentar nu se adună la total.',conflict:'Verifică bateria',title:'Flux de energie',solar:'Producție',load:'Consum',grid_import:'Din rețea',grid_export:'Livrat în rețea',extra:'Consumator',battery:'Baterie',battery_soc:'Nivel baterie (%)',extra_name:'Nume consumator',extra_icon:'Pictogramă consumator',invert_battery:'Putere pozitivă la descărcare',optional:'Opțional',charge:'Încarcă',discharge:'Descarcă',idle:'Repaus',missing:'Fără date',setup:'Alege senzorii',imp:'↙ Import net',exp:'↗ Export net',balanced:'În echilibru',hint:'Alege senzori de putere în W sau kW. Pentru baterie, valorile pozitive indică încărcarea dacă nu inversezi semnul.'},
 en:{mode:'Power calculation',direct:'Direct',calculated:'Calculated',solar_to_load:'Solar to home',calcHint:'For systems without a battery. Select solar power used directly at home, grid import and export in W or kW. Appliance power is already included.',conflict:'Check battery',title:'Energy flow',solar:'Production',load:'Consumption',grid_import:'Grid import',grid_export:'Grid export',extra:'Appliance',battery:'Battery',battery_soc:'Battery level (%)',extra_name:'Appliance name',extra_icon:'Appliance icon',invert_battery:'Positive power means discharging',optional:'Optional',charge:'Charging',discharge:'Discharging',idle:'Idle',missing:'No data',setup:'Select sensors',imp:'↙ Net import',exp:'↗ Net export',balanced:'Balanced',hint:'Choose power sensors in W or kW. Positive battery values mean charging unless you reverse the sign.'}
};
const main=['solar','grid_import','load','grid_export'];
const calculated=c=>c.mode==='calculated'||(!c.mode&&!!c.solar_to_load);
const inputs=c=>calculated(c)?['solar_to_load','grid_import','grid_export']:main;
class FluxEditor extends HTMLElement {
 constructor(){
  super();this.attachShadow({mode:'open'});
  this.shadowRoot.innerHTML='<p></p><ha-form></ha-form>';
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
  const lang=language(this.h),t=strings[lang],f=this.form;
  f.hass=this.h;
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
    ...fields.map(name=>({
     name,required:required.includes(name),selector:name==='invert_battery'?{boolean:{}}:name==='extra_name'?{text:{}}:name==='extra_icon'?{icon:{}}:{entity:{domain:'sensor'}}
    }))
   ];
  }
  if(this.formConfig!==this.config){
   this.formConfig=this.config;
   f.data={...this.config,mode};
  }
 }
}
class FluxSolar extends HTMLElement {
 static getStubConfig(){return {}}
 static getConfigElement(){return document.createElement('flux-solar-editor')}
 constructor(){super();this.attachShadow({mode:'open'})}
 getCardSize(){return this.cfg?.battery||this.cfg?.extra?8:6}
 setConfig(c){this.cfg=c;this.langKey=null;this.update()}
 set hass(h){this.h=h;this.update()}
 build(lang){
  const c=this.cfg,t=strings[lang];
  this.langKey=lang;this.last=null;
  this.fmt=new Intl.NumberFormat(lang,{maximumFractionDigits:2});
  this.keys=[...main,...['battery','extra'].filter(k=>c[k])];
  const tile=k=>`<button class="${k}"><span class="row"><i>${icon(k.startsWith('grid')?'grid':k)}</i><em></em></span><label></label><strong></strong></button>`;
  this.shadowRoot.innerHTML=`<style>${css}button:disabled{cursor:default;color:inherit}button:disabled:hover{background:#ffffff65}</style><ha-card><header><h2></h2><small></small></header><main>
  <svg class="wire" viewBox="0 0 90 71" preserveAspectRatio="none" aria-hidden="true">${paths.map(d=>`<g><path d="${d}"/><path d="${d}" visibility="hidden"/></g>`).join('')}</svg>
  ${this.keys.slice(0,4).map(tile).join('')}<div class="hub">${icon('bolt')}</div></main><footer>${this.keys.slice(4).map(tile).join('')}</footer></ha-card>`;
  this.q=s=>this.shadowRoot.querySelector(s);
  this.q('h2').textContent=t.title;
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
 update(){
  if(!this.cfg||!this.h)return;
  const lang=language(this.h),t=strings[lang];
  if(this.langKey!==lang)this.build(lang);
  const c=this.cfg,state=k=>this.h.states[c[k]];
  const refs=[...this.keys,'battery_soc','solar_to_load'].map(state);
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
  this.q('header small').textContent=conflict?t.conflict:inputs(c).some(k=>!c[k])?t.setup:main.some(k=>val[k]==null)?t.missing:a>b?t.imp:a<b?t.exp:t.balanced;
  const wires=this.shadowRoot.querySelectorAll('g');
  this.keys.forEach((k,i)=>{
   let v=val[k], status=['↘','↙','↙','↘'][i]||'';
   if(k==='battery'){
    if(v!=null&&c.invert_battery)v=-v;
    status=v==null?'':v>0?t.charge:v<0?t.discharge:t.idle;
    this.q('.battery label').textContent=t.battery+(soc!=null?' · '+Math.round(soc)+'%':'');
   }
   const el=this.q('.'+k);
   el.querySelector('em').textContent=i<4&&!v?'':status;
   const n=el.querySelector('strong'),w=v!=null&&Math.abs(v)<1&&v!==0;
   const value=v==null?'—':this.fmt.format(Math.abs(v)*(w?1000:1));
   n.style.fontSize=value.length>5?'4cqw':'';
   n.textContent=value;
   const unit=document.createElement('small');unit.textContent=v==null?'':w?' W':' kW';n.append(unit);
   if(i<4){
    const g=wires[i];g.setAttribute('class',v?'active':'');
    g.lastChild.setAttribute('visibility',v?'visible':'hidden');
    g.lastChild.setAttribute('class',i<2?'pulse':'pulse reverse');
   }
  });
 }
}
if(!customElements.get('flux-solar')){
 customElements.define('flux-solar-editor',FluxEditor);
 customElements.define('flux-solar',FluxSolar);
 (window.customCards ||= []).push({type:'flux-solar',name:'Flux Solar',preview:true});
}
})();
