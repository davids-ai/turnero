const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const io = require('socket.io-client');
require('dotenv').config();

let mainWindow;

function createWindow() {
  const { screen } = require('electron');
  const primaryDisplay = screen.getPrimaryDisplay();
  const { width, height } = primaryDisplay.workAreaSize;
  const winWidth = 480;
  const winHeight = 220;
  mainWindow = new BrowserWindow({
    width: winWidth,
    height: winHeight,
    x: Math.max(0, width - winWidth - 20),
    y: Math.max(0, height - winHeight - 20),
    resizable: false,
    frame: false,
    alwaysOnTop: true,
    transparent: false,
    show: false,
    skipTaskbar: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });
  // Bloquear el cierre manual
  mainWindow.on('close', (e) => {
    e.preventDefault();
    mainWindow.hide();
  });
  mainWindow.loadFile('notificacion.html');
}

app.whenReady().then(() => {
  createWindow();

  // Mostrar ventana en estado esperando turno al iniciar
  mainWindow.once('ready-to-show', () => {
    mainWindow.webContents.send('nuevo-turno', {
      paciente_nombre: '',
      paciente_documento: '',
      estado: 'esperando'
    });
    mainWindow.show();
  });

  // Conexión al WebSocket
  const { API_URL } = process.env;
  const socket = io(API_URL.replace('/api/consulta-turnos/usuario/2', ''));

  socket.on('connect', () => {
  socket.emit('subscribe', { usuarioId: 3 });
  });

  socket.on('nuevo_turno', (turnos) => {
    try {
      console.log('[SOCKET] Evento nuevo_turno recibido:', turnos);
      let turnosArray = Array.isArray(turnos) ? turnos : [turnos];
      const esperando = turnosArray.filter(t => t.estado === 'esperando');
      console.log('[SOCKET] Turnos en estado esperando:', esperando);
      if (esperando.length > 0) {
        mainWindow.webContents.send('nuevo-turno', esperando[0]);
        mainWindow.show();
      } else {
        mainWindow.hide();
      }
    } catch (error) {
      console.error('[SOCKET] Error procesando evento nuevo_turno:', error);
    }
  });
});

ipcMain.on('aceptar-turno', (event, turnoId) => {
  // Aquí puedes manejar la acción de aceptar el turno
  console.log('Turno aceptado:', turnoId);
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
