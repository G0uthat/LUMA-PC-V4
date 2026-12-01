const fs = require('node:fs');
const path = require('node:path');
function validate(raw) {
  if (typeof raw !== 'string') throw new Error('Invalid workspace');
  const data = JSON.parse(raw);
  if (!data || !Array.isArray(data.documents) || !Array.isArray(data.notebooks)) throw new Error('Invalid workspace structure');
  return raw;
}
function readWorkspace(file) {
  for (const candidate of [file, file + '.bak']) {
    if (!fs.existsSync(candidate)) continue;
    try { return validate(fs.readFileSync(candidate, 'utf8')); } catch { /* try backup */ }
  }
  if (fs.existsSync(file) || fs.existsSync(file + '.bak')) throw new Error('Workspace and backup unreadable');
  return null;
}
function writeWorkspace(file, raw) {
  validate(raw);
  fs.mkdirSync(path.dirname(file), {recursive:true});
  const tmp = file + '.tmp';
  const fd = fs.openSync(tmp, 'w');
  try { fs.writeFileSync(fd, raw, 'utf8'); fs.fsyncSync(fd); } finally { fs.closeSync(fd); }
  if (fs.existsSync(file)) {
    let old;
    try { old = validate(fs.readFileSync(file,'utf8')); } catch { /* preserve previous valid backup */ }
    if (old !== undefined) { fs.writeFileSync(file+'.bak.tmp',old,'utf8'); fs.renameSync(file+'.bak.tmp',file+'.bak'); }
  }
  fs.renameSync(tmp,file);
}
module.exports = {readWorkspace, writeWorkspace};
