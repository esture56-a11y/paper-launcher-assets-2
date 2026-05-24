// Проверка режима разработки для Paper Launcher
// Возвращает true если запущено в режиме разработки

module.exports = !require('electron').app.isPackaged
