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
console.log('Smoke checks passed');
