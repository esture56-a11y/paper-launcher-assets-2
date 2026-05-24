// Система авторизации для Paper Launcher
// Поддержка Microsoft и ely.by (offline режим)

const { ipcRenderer } = require('electron')
const { MSFT_OPCODE, MSFT_REPLY_TYPE, MSFT_ERROR, ELYBY_OPCODE, ELYBY_REPLY_TYPE } = require('./ipcconstants')
const CONFIG = require('./config')

class AuthManager {
    constructor() {
        this.currentAuthType = 'microsoft' // microsoft или elyby
        this.accounts = []
        this.selectedAccount = null
        
        // Загрузка сохранённых аккаунтов
        this.loadAccounts()
        
        // Настройка обработчиков событий
        this.setupEventListeners()
    }

    // Загрузка аккаунтов из localStorage
    loadAccounts() {
        try {
            const saved = localStorage.getItem('paperlauncher_accounts')
            if (saved) {
                this.accounts = JSON.parse(saved)
            }
        } catch (e) {
            console.error('Ошибка загрузки аккаунтов:', e)
            this.accounts = []
        }
    }

    // Сохранение аккаунтов
    saveAccounts() {
        try {
            localStorage.setItem('paperlauncher_accounts', JSON.stringify(this.accounts))
        } catch (e) {
            console.error('Ошибка сохранения аккаунтов:', e)
        }
    }

    // Настройка обработчиков событий
    setupEventListeners() {
        // Microsoft авторизация - ответ на вход
        ipcRenderer.on(MSFT_OPCODE.REPLY_LOGIN, (event, type, data, view) => {
            if (type === MSFT_REPLY_TYPE.ERROR) {
                this.onAuthError(data, view)
            } else if (type === MSFT_REPLY_TYPE.SUCCESS) {
                this.onMicrosoftAuthSuccess(data, view)
            }
        })

        // Microsoft авторизация - ответ на выход
        ipcRenderer.on(MSFT_OPCODE.REPLY_LOGOUT, (event, type, uuid, isLastAccount) => {
            if (type === MSFT_REPLY_TYPE.SUCCESS) {
                this.onMicrosoftLogout(uuid, isLastAccount)
            }
        })

        // Ely.by авторизация - ответ на вход
        ipcRenderer.on(ELYBY_OPCODE.REPLY_LOGIN, (event, type, data, view) => {
            if (type === ELYBY_REPLY_TYPE.ERROR) {
                this.onAuthError(data, view)
            } else if (type === ELYBY_REPLY_TYPE.SUCCESS) {
                this.onElybyAuthSuccess(data, view)
            }
        })

        // Ely.by авторизация - ответ на выход
        ipcRenderer.on(ELYBY_OPCODE.REPLY_LOGOUT, (event, type, uuid, isLastAccount) => {
            if (type === ELYBY_REPLY_TYPE.SUCCESS) {
                this.onElybyLogout(uuid, isLastAccount)
            }
        })
    }

    // Переключение типа авторизации
    setAuthType(type) {
        this.currentAuthType = type
        localStorage.setItem('paperlauncher_auth_type', type)
        
        // Обновление UI
        this.updateAuthUI()
    }

    // Получение текущего типа авторизации
    getAuthType() {
        return localStorage.getItem('paperlauncher_auth_type') || 'microsoft'
    }

    // Обновление UI в зависимости от типа авторизации
    updateAuthUI() {
        const microsoftBtn = document.getElementById('auth-microsoft')
        const elybyBtn = document.getElementById('auth-elyby')
        
        if (microsoftBtn && elybyBtn) {
            if (this.currentAuthType === 'microsoft') {
                microsoftBtn.classList.add('active')
                elybyBtn.classList.remove('active')
            } else {
                microsoftBtn.classList.remove('active')
                elybyBtn.classList.add('active')
            }
        }
    }

    // Вход через Microsoft
    loginMicrosoft() {
        const successView = '#login-view-success'
        const cancelView = '#login-view-cancel'
        ipcRenderer.send(MSFT_OPCODE.OPEN_LOGIN, successView, cancelView)
    }

    // Вход через ely.by
    async loginElyby(username, password) {
        try {
            // Отправка запроса к API ely.by
            const response = await fetch(`${CONFIG.auth.elyby.apiUrl}/authenticate`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: username,
                    password: password
                })
            })

            const data = await response.json()

            if (data.status === 'ok' || data.accessToken) {
                // Успешная авторизация
                const account = {
                    type: 'elyby',
                    uuid: data.uuid || this.generateUUID(),
                    username: data.username || username,
                    accessToken: data.accessToken,
                    skinUrl: data.skinUrl || null
                }

                this.addAccount(account)
                this.selectAccount(account.uuid)
                
                // Загрузка скина
                this.loadElybySkin(account)
                
                return { success: true, account }
            } else {
                throw new Error(data.error || 'Неверный логин или пароль')
            }
        } catch (error) {
            console.error('Ошибка авторизации ely.by:', error)
            return { success: false, error: error.message }
        }
    }

    // Обработка успеха Microsoft авторизации
    onMicrosoftAuthSuccess(data, view) {
        // Здесь должна быть логика обмена кода на токен
        // Упрощённая версия для примера
        const account = {
            type: 'microsoft',
            uuid: data.id || this.generateUUID(),
            username: data.name || 'Microsoft User',
            accessToken: data.code,
            xblToken: data.xblToken,
            mcToken: data.mcToken
        }

        this.addAccount(account)
        this.selectAccount(account.uuid)
        
        // Переход на главный экран
        this.showMainView()
    }

    // Обработка успеха ely.by авторизации
    onElybyAuthSuccess(data, view) {
        const account = {
            type: 'elyby',
            uuid: data.uuid,
            username: data.username,
            accessToken: data.accessToken
        }

        this.addAccount(account)
        this.selectAccount(account.uuid)
        this.showMainView()
    }

    // Ошибка авторизации
    onAuthError(error, view) {
        console.error('Ошибка авторизации:', error)
        alert(`Ошибка авторизации: ${error}`)
    }

    // Выход из Microsoft
    logoutMicrosoft(uuid) {
        const account = this.getAccount(uuid)
        if (!account) return

        const isLastAccount = this.accounts.length === 1
        ipcRenderer.send(MSFT_OPCODE.OPEN_LOGOUT, uuid, isLastAccount)
    }

    // Выход из ely.by
    logoutElyby(uuid) {
        const account = this.getAccount(uuid)
        if (!account) return

        this.removeAccount(uuid)
        
        if (this.accounts.length === 0) {
            this.selectedAccount = null
            this.showLoginView()
        } else {
            this.selectAccount(this.accounts[0].uuid)
        }
    }

    // Добавление аккаунта
    addAccount(account) {
        const existing = this.accounts.find(a => a.uuid === account.uuid)
        if (existing) {
            Object.assign(existing, account)
        } else {
            this.accounts.push(account)
        }
        this.saveAccounts()
    }

    // Удаление аккаунта
    removeAccount(uuid) {
        this.accounts = this.accounts.filter(a => a.uuid !== uuid)
        this.saveAccounts()
    }

    // Выбор аккаунта
    selectAccount(uuid) {
        this.selectedAccount = this.accounts.find(a => a.uuid === uuid)
        localStorage.setItem('paperlauncher_selected_account', uuid)
        this.updateAccountUI()
    }

    // Получение аккаунта
    getAccount(uuid) {
        return this.accounts.find(a => a.uuid === uuid)
    }

    // Обновление UI аккаунта
    updateAccountUI() {
        if (!this.selectedAccount) return

        const usernameEl = document.getElementById('account-username')
        const skinEl = document.getElementById('account-skin')
        
        if (usernameEl) {
            usernameEl.textContent = this.selectedAccount.username
        }
        
        if (skinEl && this.selectedAccount.skinUrl) {
            skinEl.src = this.selectedAccount.skinUrl
        }
    }

    // Загрузка скина ely.by
    async loadElybySkin(account) {
        if (account.type !== 'elyby') return

        try {
            const response = await fetch(`${CONFIG.auth.elyby.skinsUrl}/${account.uuid}`)
            const data = await response.json()
            
            if (data.skin) {
                account.skinUrl = data.skin.url
                this.saveAccounts()
                this.updateAccountUI()
            }
        } catch (e) {
            console.error('Ошибка загрузки скина:', e)
        }
    }

    // Генерация UUID
    generateUUID() {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
            const r = Math.random() * 16 | 0
            const v = c === 'x' ? r : (r & 0x3 | 0x8)
            return v.toString(16)
        })
    }

    // Показ главного экрана
    showMainView() {
        document.getElementById('login-view').style.display = 'none'
        document.getElementById('main-view').style.display = 'flex'
    }

    // Показ экрана входа
    showLoginView() {
        document.getElementById('login-view').style.display = 'flex'
        document.getElementById('main-view').style.display = 'none'
    }

    // Получение токена для запуска игры
    getGameToken() {
        if (!this.selectedAccount) return null
        
        if (this.selectedAccount.type === 'microsoft') {
            return this.selectedAccount.mcToken
        } else {
            return this.selectedAccount.accessToken
        }
    }
}

// Экспорт экземпляра
module.exports = new AuthManager()
