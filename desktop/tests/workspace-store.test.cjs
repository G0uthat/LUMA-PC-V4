const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {readWorkspace,writeWorkspace}=require('../electron/workspace-store.cjs');
test('empty library, backup, corruption and invalid writes',()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'luma-')); const file=path.join(dir,'workspace.json');
 try {
 const a=JSON.stringify({documents:[],notebooks:[]}); const b=JSON.stringify({documents:[{id:'a'}],notebooks:[]});
 assert.equal(readWorkspace(file),null); writeWorkspace(file,a); assert.equal(readWorkspace(file),a); writeWorkspace(file,b); assert.equal(readWorkspace(file),b);
 assert.throws(()=>writeWorkspace(file,'{}')); assert.equal(readWorkspace(file),b); fs.writeFileSync(file,'broken'); assert.equal(readWorkspace(file),a);
 writeWorkspace(file,b); assert.equal(fs.readFileSync(file+'.bak','utf8'),a);
 fs.writeFileSync(file,'broken'); fs.writeFileSync(file+'.bak','broken'); assert.throws(()=>readWorkspace(file));
 } finally {fs.rmSync(dir,{recursive:true,force:true});}
});
