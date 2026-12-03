const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const definitions = new Map();
const ctx = {HTMLElement: class {}, customElements:{get:k=>definitions.get(k),define:(k,v)=>definitions.set(k,v)},window:{},console,navigator:{language:'en'}};
const code = fs.readFileSync(require('node:path').join(__dirname,'../dist/lb-nameplate-studio.js'),'utf8');
vm.runInNewContext(code,ctx);
assert.ok(definitions.has('lb-nameplate-studio'));
assert.ok(definitions.has('lb-nameplate-studio-editor'));
assert.equal(ctx.window.customCards.length,1);
const Card=definitions.get('lb-nameplate-studio');
assert.equal(Card.getStubConfig({language:'da'}).name,'DIT NAVN');
assert.equal(Card.getStubConfig().text_color,'auto');
assert.equal(Card.getStubConfig().variant,'crystal_red');
assert.equal(Card.getStubConfig({language:'fr'}).name,'YOUR NAME');
assert.notEqual(Card.getStubConfig().id,Card.getStubConfig().id);
vm.runInNewContext(code,ctx);
assert.equal(ctx.window.customCards.length,1);
assert.ok(!code.includes('/local/lb-nameplate/'));
const manifest=JSON.parse(fs.readFileSync(require('node:path').join(__dirname,'../hacs.json'),'utf8'));
assert.equal(manifest.filename,'lb-nameplate-studio.js');
for (const color of ['red','blue','gray','yellow','green']) {
  assert.ok(code.includes(`['busplys_${color}',`));
  assert.ok(code.includes(`"busplys_${color}":"data:image/webp;base64,`));
  assert.ok(code.includes(`'bus_${color}':'crystal_${color}'`));
}
assert.equal(Card.getVariants().flatMap(g=>g.variants).length,37);
assert.equal(new Set(Card.getVariants().flatMap(g=>g.variants)).size,37);
const card=Object.create(Card.prototype);card._render=()=>{card._lang=card._config?.language==='da'?'da':card._hass?.language||'en';};card._applyConfigAppearance=()=>{};card._preview=()=>{};
card.hass={language:'en',user:{id:'a',name:'Alex'},states:{}};
card.setConfig({name:'Default',variant:'bus_green',user_profiles:[{user_id:'b',name:'Sam',variant:'gold',text_size:80,outline_width:0}]});
assert.equal(card._active.variant,'crystal_green');assert.equal(card._active.name,'Default');assert.equal(card._localAllowed,false);
card.hass={language:'en',user:{id:'b',name:'Sam'},states:{}};
assert.equal(card._active.variant,'gold');assert.equal(card._active.name,'Sam');assert.equal(card._active.text_size,80);assert.equal(card._active.outline_width,0);
card.hass={language:'en',user:{id:'c',name:'Guest'},states:{}};assert.equal(card._active.name,'Default');
card.setConfig({name:'Default',variant:'crystal_green',design_rules:[{entity:'person.a',operator:'eq',value:'home',name:'HOME',variant:'solid_green',glow_strength:75},{entity:'sensor.temp',operator:'gt',value:25,name:'HOT',variant:'solid_red'}]});
card.hass={language:'en',user:{id:'b'},states:{'person.a':{state:'home'},'sensor.temp':{state:'29'}}};assert.equal(card._active.name,'HOME');assert.equal(card._active.glow_mode,'fixed');assert.equal(card._active.glow_strength,75);
card.hass={language:'en',user:{id:'b'},states:{'person.a':{state:'not_home'},'sensor.temp':{state:'29'}}};assert.equal(card._active.name,'HOT');
card.hass={language:'en',user:{id:'b'},states:{'person.a':{state:'unavailable'},'sensor.temp':{state:'unknown'}}};assert.equal(card._active.name,'Default');
// Native dynamic subtitle and presence-based styles.
const presence = state=>({language:'da',user:{id:'b'},states:state===null?{}:{'person.a':{state,attributes:{friendly_name:'Alex'}}}});
card.hass=presence('home');
card.setConfig({language:'da',name:'Alex',entity:'person.a',variant:'busplys_green',subtitle_source:'entity',glow_mode:'fixed',glow_color:'#36d477',glow_strength:44,design_rules:[{entity:'person.a',operator:'ne',value:'home',variant:'busplys_red',glow_color:'#ff3030'}]});
for(const [state,label] of [['home','Hjemme'],['not_home','Ude'],['away','Ude'],['unknown','Ukendt'],['unavailable','Utilgængelig'],['KIF','KIF'],['IAT','IAT'],[null,'Utilgængelig']]){
  card.hass=presence(state);
  assert.equal(card._active.name,'Alex');assert.equal(card._active.subtitle,label);assert.equal(card._active.variant,state==='home'?'busplys_green':'busplys_red');assert.equal(card._active.glow_color,state==='home'?'#36d477':'#ff3030');assert.equal(card._active.glow_strength,44);
}
card.setConfig({name:'Alex',language:'da',subtitle:'Fixed',subtitle_source:'entity',subtitle_entity:'person.a',subtitle_attribute:'friendly_name',design_rules:[{entity:'person.a',operator:'eq',value:'unknown',subtitle:'Override'}]});
card.hass=presence('home');assert.equal(card._active.subtitle,'Alex');card.hass=presence('unknown');assert.equal(card._active.subtitle,'Override');
card.setConfig({name:'Alex',subtitle:'Static'});card.hass=presence('away');assert.equal(card._active.subtitle,'Static');
console.log('Smoke checks passed');

// Release version must agree across the public entry points.
const root=require('node:path').join(__dirname,'..');
const read=name=>fs.readFileSync(require('node:path').join(root,name),'utf8');
const version=code.match(/const VERSION = '([0-9]+\.[0-9]+\.[0-9]+)'/)[1];
assert.ok(code.includes(`| v${version} |`));
assert.equal(read('CHANGELOG.md').match(/^## ([0-9]+\.[0-9]+\.[0-9]+)/m)[1],version);
assert.ok(read('README.md').includes(`**Version ${version}**`));
assert.ok(read('README.md').includes(`lb-nameplate-studio.js?v=${version}`));
assert.ok(read('index.html').includes(`releases/tag/v${version}\">v${version}<`));
for(const file of ['dist/lb-nameplate-studio.js','demo.js'])assert.ok(read('index.html').includes(`${file}?v=${version}`));
console.log(`Release version checks passed: ${version}`);
