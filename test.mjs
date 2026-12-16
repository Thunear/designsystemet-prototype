import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';

const code = ['model','art','front','controls','previews','dialogs']
  .map(name => readFileSync('src/' + name + '.js', 'utf8')).join('\n');
const document = { getElementById() { return { addEventListener() {} }; } };
const app = runInNewContext(code + `
  ({ state, presets, current, homepage, builder, panelViews, previewViews,
     exportFile, readTheme, variables, ratio, scale, checkpoint, stepHistory })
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
const radius = app.current().radius;
app.checkpoint();
app.current().radius = 9;
app.stepHistory('undo');
assert.equal(app.current().radius, radius);
app.stepHistory('redo');
assert.equal(app.current().radius, 9);
assert.throws(() => app.readTheme({colors:{accent:'not-hex'}}, app.current()));
assert.throws(() => app.readTheme({colors:{'bad name':'#FFCCAA'}}, app.current()));
console.log('Model, rendering and export checks passed.');
