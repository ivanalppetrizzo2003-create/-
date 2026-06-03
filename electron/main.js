import { app, BrowserWindow } from 'electron';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 禁用自动播放限制，允许启动钢琴音效自动播放
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
    // 隐藏默认的顶部菜单栏，保证应用沉浸感
    autoHideMenuBar: true,
  });

  // 判断是否为开发环境
  const isDev = process.env.NODE_ENV === 'development';

  if (isDev) {
    // 开发环境加载 Vite 本地服务
    mainWindow.loadURL('http://localhost:5173');
    // 可以自动打开开发者工具
    // mainWindow.webContents.openDevTools();
  } else {
    // 生产环境加载打包后的本地文件
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
