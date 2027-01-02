// Run with: node --test     (no packages needed)
import {test} from 'node:test';import assert from 'node:assert/strict';import {readFileSync as rd,existsSync} from 'node:fs';
const f=n=>rd(new URL('../'+n,import.meta.url),'utf8'),has=n=>existsSync(new URL('../'+n,import.meta.url));
const html=f('index.html'),app=has('app.js')?f('app.js'):html,heads=f('_headers');
test('no code is loaded from other websites',()=>{assert.doesNotMatch(html+app,/(src=|load\(|import\()\s*["'`]https?:/);assert.ok(has('three.min.js'))});
test('the page has no inline scripts, so the browser can refuse injected ones',()=>{assert.doesNotMatch(html,/<script(?![^>]*\bsrc=)/);assert.doesNotMatch(html,/\son\w+=/i)});
test('browser safety rules are on',()=>{const c=heads.match(/Content-Security-Policy: (.*)/)?.[1]||'';assert.match(c,/default-src 'none'/);assert.match(c,/script-src 'self' blob:;/);assert.match(c,/connect-src 'self';/);assert.match(c,/frame-ancestors/);assert.match(heads,/nosniff/)});
test('form fields have limits',()=>{for(const id of['nm','ph','ms'])assert.match(html,new RegExp(`id="${id}"[^>]*maxlength=`));const p=new RegExp('^(?:'+html.match(/id="ph"[^>]*pattern="([^"]+)"/)[1]+')$','v');for(const ok of['9876543210','+91 98765 43210','+44 7911 123456'])assert.ok(p.test(ok),ok);for(const bad of['++++++++++','          ','123','abcdefghij'])assert.ok(!p.test(bad),bad)});
test('project details are always escaped',()=>assert.doesNotMatch(app,/\$\{b\}/));
test('internal notes are not public',()=>{const r=has('_redirects')?f('_redirects'):'';assert.match(r,/^\/README\.md /m);assert.match(r,/^\/tests\/\* /m)});
test('no keys in the files',()=>assert.doesNotMatch(html+app+f('scene.js')+f('README.md'),/AKIA[0-9A-Z]{16}|AIza[\w-]{35}|ghp_\w{36}|sk-[\w-]{24,}|rzp_(live|test)_\w+|PRIVATE KEY/));
