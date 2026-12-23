// The card search's semantic index covers every card, and its three files (JSON, binary, script) agree.
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict');
const context = vm.createContext({ window: {} }), ids = [];
const dataFiles = [...fs.readFileSync('index.html','utf8').matchAll(/src="(js\/data\/(?:geometry|algebra|number-theory|counting|patterns)\.js)\?v=/g)].map(m => m[1]);
for (const path of dataFiles) vm.runInContext(fs.readFileSync(path, 'utf8'), context);
for (const section of context.window.MATH_SECTIONS || []) for (const subsection of section.subsections || []) for (const formula of subsection.formulas || []) ids.push(formula.id);
// New cards must ship with all three semantic-index artifacts, rather than silently falling back to lexical search.
const vectorHeader=JSON.parse(fs.readFileSync('js/data/search-vectors.json','utf8'));
assert.deepEqual(vectorHeader.ids.slice().sort(),ids.sort(),'semantic index must cover the current card corpus');
const vectorBytes=fs.readFileSync('js/data/search-vectors.bin');
assert.equal(vectorBytes.length,(vectorHeader.words.length+vectorHeader.ids.length*vectorHeader.vectorsPerCard)*vectorHeader.dims,'vector binary/header sizes agree');
const fallback={window:{}};vm.runInNewContext(fs.readFileSync('js/data/search-vectors.js','utf8'),fallback);
assert.deepEqual(JSON.parse(JSON.stringify(fallback.window.MATH_SEARCH_VECTORS.header)),vectorHeader,'script fallback/header agree');
assert.ok(Buffer.from(fallback.window.MATH_SEARCH_VECTORS.bin,'base64').equals(vectorBytes),'script fallback/binary agree');
console.log(`Search artifacts: ${vectorHeader.ids.length} current cards; JSON, binary and script fallback agree.`);
