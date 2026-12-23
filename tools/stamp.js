#!/usr/bin/env node
/* Writes the version from shared/core.js into every page: src="shared/menu.js?v=1.2.1".

     node tools/stamp.js            after changing VERSION, or after adding a chapter
     node tools/stamp.js --check    only looks; exit code 1 if a page is out of date

   Why: browsers keep files for a while. Without the version in the address, the
   first visit after an update could mix an old page with new scripts, and the page
   stayed at "Loading …". A new address is never answered from the old files. */
'use strict';
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
const version = /VERSION: '([^']+)'/.exec(fs.readFileSync(path.join(ROOT, 'shared', 'core.js'), 'utf8'))[1];
const pages = ['index.html', 'training.html', ...fs.readdirSync(path.join(ROOT, 'chapters')).filter(f => f.endsWith('.html')).map(f => 'chapters/' + f)];
const old = pages.filter(f => {
  const file = path.join(ROOT, f), text = fs.readFileSync(file, 'utf8');
  const next = text.replace(/((?:src|href)="(?!https?:)[^"?]+\.(?:js|css))(?:\?v=[^"]*)?"/g, `$1?v=${version}"`);
  if (next === text) return false;
  if (!process.argv.includes('--check')) fs.writeFileSync(file, next);
  return true;
});
if (process.argv.includes('--check')) {
  console.log(old.length ? `version ${version} is missing in: ${old.join(', ')} (run: node tools/stamp.js)` : `stamps: OK (${pages.length} pages, version ${version})`);
  process.exitCode = old.length ? 1 : 0;
} else console.log(`version ${version}: ${old.length} of ${pages.length} pages updated`);
