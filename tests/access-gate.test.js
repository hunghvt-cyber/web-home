import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {JSDOM} from 'jsdom';

test('private app lock card follows Homepage login state and hides the workspace on logout',()=>{
 const dom=new JSDOM('<section id="app-lock" data-access-lock="app-workspace"><form><input type="password"><button type="submit">Open</button><p role="status"></p></form></section><div id="app-workspace" hidden></div>',{runScripts:'outside-only',url:'https://homepage-nas.vercel.app/app/'});
 const w=dom.window;w.PortalAccount={state:{authenticated:false}};w.eval(readFileSync('public/access-gate.js','utf8'));
 const lock=w.document.getElementById('app-lock'),workspace=w.document.getElementById('app-workspace');
 assert.equal(lock.hidden,false);assert.equal(workspace.hidden,true);
 w.dispatchEvent(new w.CustomEvent('account-change',{detail:{authenticated:true}}));assert.equal(lock.hidden,true);assert.equal(workspace.hidden,false);
 w.dispatchEvent(new w.CustomEvent('account-change',{detail:{authenticated:false}}));assert.equal(lock.hidden,false);assert.equal(workspace.hidden,true);
 dom.window.close();
});
