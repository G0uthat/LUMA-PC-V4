// Installed Windows builds only. No credentials are embedded in the application.
async function checkStartupUpdate({app, dialog}) {
  if (!app.isPackaged || process.platform !== 'win32' || process.env.PORTABLE_EXECUTABLE_DIR) return false;
  let updater;
  try {
    updater = require('electron-updater').autoUpdater;
    updater.autoDownload = false;
    updater.autoInstallOnAppQuit = false;
    updater.on('error', error => console.error('Update error', error));
    let timer;
    const result = await Promise.race([updater.checkForUpdates(), new Promise(resolve => {timer=setTimeout(()=>resolve(null),4500);})]).finally(()=>clearTimeout(timer));
    if (!result?.isUpdateAvailable) return false;
    const answer = await dialog.showMessageBox({type:'info',title:'Luma Update',message:`Luma ${result.updateInfo.version} está disponible`,detail:'Puedes actualizar antes de abrir Luma o continuar con tu versión actual.',buttons:['Actualizar','Continuar'],defaultId:0,cancelId:1});
    if (answer.response !== 0) return false;
    const {BrowserWindow} = require('electron');
    const progress = new BrowserWindow({width:420,height:170,resizable:false,closable:false,title:'Luma Update',webPreferences:{sandbox:true,contextIsolation:true,nodeIntegration:false}});
    await progress.loadURL('data:text/html;charset=utf-8,'+encodeURIComponent('<body style="font:16px system-ui;padding:20px"><h3>Descargando Luma</h3><progress max="100" value="0" style="width:100%"></progress><p id="status">Preparando…</p></body>'));
    const listener = p => {if(!progress.isDestroyed()) progress.webContents.executeJavaScript(`document.querySelector("progress").value=${Number(p.percent)||0};document.querySelector("#status").textContent=${JSON.stringify(Math.round(p.percent)+'%')}`).catch(()=>{});};
    updater.on('download-progress',listener);
    try { await updater.downloadUpdate(); } finally {updater.removeListener('download-progress',listener); if(!progress.isDestroyed()) progress.destroy();}
    updater.quitAndInstall(false,true);
    return true;
  } catch (error) { console.error('Startup update skipped',error); return false; }
}
module.exports={checkStartupUpdate};
