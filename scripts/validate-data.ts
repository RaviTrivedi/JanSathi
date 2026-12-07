import assert from 'node:assert/strict';
import {listCategories, listHelplines, listStates, listDistricts, listCities} from '../shared/directory/repository';
import {searchDirectory} from '../shared/directory/search';
import keywords from '../data/search/keywords.json';
import helplines from '../data/helplines/helplines.json';

const published = listHelplines();
for (const h of published) {
  assert(searchDirectory(h.dialNumber).some(r => r.kind === 'helpline' && r.record.id === h.id));
}
for (const number of ['112', '૧૧૨', '११२']) {
  assert.equal(searchDirectory(number)[0]?.record.slug, 'erss');
}
assert.deepEqual(searchDirectory('11'), []);
for (const k of keywords) {
  for (const term of Object.values(k.aliases).flat()) {
    assert(searchDirectory(term).some(h => h.record.id === k.target.id), term);
  }
}
assert(listHelplines({locationId: 'in-gj-c-anand'}).some(h => h.slug === 'karuna-anand'));
assert(!listHelplines({locationId: 'in-gj-c-surat'}).some(h => h.slug === 'karuna-anand'));
assert(listHelplines({locationId: 'in-gj-c-surat'}).some(h => h.slug === 'erss'));
const states = listStates(), districts = states.flatMap(s => listDistricts(s.id));
console.log({
  categories: listCategories().length, publishedHelplines: published.length,
  unpublishedHelplines: helplines.length - published.length, states: states.length,
  districts: districts.length, cities: districts.flatMap(d => listCities(d.id)).length,
  keywordGroups: keywords.length,
  aliases: keywords.flatMap(k => Object.values(k.aliases).flat()).length
});
