// Preloader для Paper Launcher
// Загружается до основного приложения

const { ipcRenderer } = require('electron')

// Глобальные переменные
window.authManager = null
window.distroManager = null
window.CONFIG = null

// Ожидание загрузки DOM
document.addEventListener('DOMContentLoaded', () => {
    console.log('Paper Launcher - Preloader initialized')
    
    // Динамическая загрузка модулей
    const loadModules = async () => {
        try {
            // Загрузка конфигурации
            window.CONFIG = require('./config')
            
            // Загрузка менеджера авторизации
            window.authManager = require('./auth')
            
            // Загрузка менеджера дистрибутива
            window.distroManager = require('./distromanager')
            
            // Инициализация
            await initLauncher()
        } catch (error) {
            console.error('Ошибка загрузки модулей:', error)
            showError('Не удалось загрузить модули лаунчера')
        }
    }
    
    loadModules()
})

// Инициализация лаунчера
async function initLauncher() {
    try {
        // Инициализация дистрибутива
        await window.distroManager.initialize()
        
        // Обновление UI с информацией о версии
        updateVersionInfo()
        
        // Проверка сохранённого аккаунта
        checkSavedAccount()
        
        console.log('Paper Launcher initialized successfully')
    } catch (error) {
        console.error('Ошибка инициализации:', error)
    }
}

// Обновление информации о версии
function updateVersionInfo() {
    const versionEl = document.getElementById('version-info')
    if (versionEl) {
        versionEl.textContent = `Minecraft ${window.CONFIG.minecraftVersion} | Forge ${window.CONFIG.forgeVersion}`
    }
}

// Проверка сохранённого аккаунта
function checkSavedAccount() {
    const savedAccount = localStorage.getItem('paperlauncher_selected_account')
    if (savedAccount && window.authManager) {
        const account = window.authManager.getAccount(savedAccount)
        if (account) {
            window.authManager.selectAccount(savedAccount)
            window.authManager.showMainView()
        }
    }
}

// Показ ошибки
function showError(message) {
    const errorEl = document.getElementById('error-message')
    if (errorEl) {
        errorEl.textContent = message
        errorEl.style.display = 'block'
    } else {
        alert(message)
    }
}

// Обработчик кнопки "Играть"
function onPlayClick() {
    if (!window.authManager || !window.authManager.selectedAccount) {
        showError('Пожалуйста, войдите в аккаунт')
        return
    }
    
    // Запуск игры
    launchGame()
}

// Запуск игры
async function launchGame() {
    const playBtn = document.getElementById('play-button')
    const statusEl = document.getElementById('game-status')
    
    if (playBtn) {
        playBtn.disabled = true
        playBtn.classList.add('loading')
    }
    
    if (statusEl) {
        statusEl.textContent = 'Запуск игры...'
    }
    
    try {
        // Получение токена
        const token = window.authManager.getGameToken()
        
        // Отправка запроса на запуск в главный процесс
        ipcRenderer.send('launch-game', {
            account: window.authManager.selectedAccount,
            token: token,
            version: window.distroManager.getCurrentVersion()
        })
        
        if (statusEl) {
            statusEl.textContent = 'Игра запущена!'
        }
    } catch (error) {
        console.error('Ошибка запуска игры:', error)
        if (statusEl) {
            statusEl.textContent = 'Ошибка запуска игры'
        }
    } finally {
        if (playBtn) {
            playBtn.disabled = false
            playBtn.classList.remove('loading')
        }
    }
}

// Экспорт функций в глобальную область
window.onPlayClick = onPlayClick
window.launchGame = launchGame
