// The user documentation exists in the four languages of the manifest, with
// the same structure, and names the scene and dashboard surfaces with the
// labels the Gladys UI shows in that language.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const LANGUAGES = ['en', 'fr', 'de', 'es'];
const manifest = JSON.parse(
  await readFile(new URL('../gladys-assistant-integration.json', import.meta.url), 'utf8'),
);
const docs = Object.fromEntries(
  await Promise.all(
    LANGUAGES.map(async (lang) => [
      lang,
      await readFile(new URL(`../docs/${lang}.md`, import.meta.url), 'utf8'),
    ]),
  ),
);

const headings = (text) => text.split('\n').filter((line) => /^#{1,3} /.test(line)).length;

test('every translation has the structure of the English documentation', () => {
  for (const lang of LANGUAGES) {
    assert.equal(headings(docs[lang]), headings(docs.en), `docs/${lang}.md headings`);
  }
});

test('the docs name every trigger, scene action and widget as the UI does', () => {
  const surfaces = [
    ...manifest.scene_triggers,
    ...manifest.scene_actions,
    ...manifest.widgets,
    ...manifest.actions,
  ];
  for (const lang of LANGUAGES) {
    for (const surface of surfaces) {
      assert.ok(
        docs[lang].includes(surface.label[lang]),
        `docs/${lang}.md does not mention "${surface.label[lang]}" (${surface.key})`,
      );
    }
  }
});
