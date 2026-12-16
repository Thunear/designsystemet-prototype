import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';

const code = ['model','art','marks','front','guides','stories','benefits','footer','controls','previews','dialogs']
  .map(name => readFileSync('src/' + name + '.js', 'utf8')).join('\n');
const document = { getElementById() { return { addEventListener() {} }; } };
const app = runInNewContext(code + `
  ({ state, presets, current, homepage, builder, panelViews, previewViews,
     exportFile, readTheme, variables, ratio, scale, checkpoint, stepHistory, benefitsByRole, savings })
`, { document });

for (const id of Object.keys(app.presets)) {
  app.state.id = id;
  for (const dark of [false, true]) {
    app.state.dark = dark;
    for (const lang of ['nb','en']) {
      app.state.language = lang;
      assert.match(app.homepage(), /data-do="builder"/);
      for (const view of Object.values(app.previewViews)) {
        assert.doesNotMatch(view(), /undefined|NaN/);
      }
      for (const key of Object.keys(app.panelViews)) {
        app.state.panel = key;
        assert.doesNotMatch(app.builder(), /undefined|NaN/);
      }
    }
    const theme = app.current();
    const properties = app.variables(theme, dark);
    assert.ok(app.ratio(properties['--accent'], properties['--hero']) >= 4.5);
    assert.equal(app.scale(theme.colors.accent, dark).length, 16);
    assert.equal(JSON.parse(app.exportFile('json').text).themes[id].borderRadius, theme.radius);
    assert.match(app.exportFile('css').text, /--round:/);
  }
}
// The public view and the editor preview share all content and actions.
for (const lang of ['nb','en']) {
  app.state.language = lang;
  const page = app.homepage();
  assert.match(page,/viewBox="0 0 720 102"/);
  assert.match(page,/viewBox="0 0 193 28"/);
  assert.equal((page.match(/href="#temabygger"/g)||[]).length,3);
  assert.equal((page.match(/class="first-step"/g)||[]).length,3);
  assert.equal((page.match(/class="news-story"/g)||[]).length,3);
  assert.match(page,/class="case-study" hidden/);
  assert.match(page,/data-do="storage"/);
  assert.match(page,/digitalpublicgoods\.net\/r\/designsystemet/);
  assert.match(page,lang==='nb'?/Vi gjør dette sammen/:/We build this together/);
  const covers = Array.from(page.matchAll(/<img src="(articles\/[^"]+)"/g),match=>match[1]);
  assert.equal(new Set(covers).size,6);
  for (const path of covers) {
    assert.ok(readFileSync('public/'+path).length>0);
    const slug = path.split('/')[1].split('.')[0];
    assert.ok(page.includes(`/${lang==='nb'?'no':'en'}/blog/${slug}`));
  }
  app.state.allExamples = true;
  assert.doesNotMatch(app.homepage(),/class="case-study" hidden/);
  app.state.allExamples = false;
  for (const role of Object.keys(app.benefitsByRole())) {
    app.state.audience = role;
    const text = app.benefitsByRole()[role].items[0][0];
    assert.ok(app.previewViews.page().includes(text));
  }
  const ids = Array.from(page.matchAll(/\sid="([^"]+)"/g),match=>match[1]);
  assert.equal(ids.length,new Set(ids).size);
}
assert.equal(app.savings({solutions:4,people:2,usage:'own'}).hours,4746);
assert.equal(app.savings({solutions:4,people:2,usage:'direct'}).hours,3390);
assert.equal(app.savings({solutions:0,people:2,usage:'direct'}).hours,0);
assert.equal(app.savings({solutions:2,people:1.5,usage:'direct'}).hours,1271);

const radius = app.current().radius;
app.checkpoint();
app.current().radius = 9;
app.stepHistory('undo');
assert.equal(app.current().radius, radius);
app.stepHistory('redo');
assert.equal(app.current().radius, 9);
assert.throws(() => app.readTheme({colors:{accent:'not-hex'}}, app.current()));
assert.throws(() => app.readTheme({colors:{'bad name':'#FFCCAA'}}, app.current()));
console.log('Home page, images, calculator, editor and export checks passed.');
