// Загрузчик языковых файлов для Paper Launcher
// Поддержка локализации интерфейса

const fs = require('fs-extra')
const path = require('path')

class LangLoader {
    constructor() {
        this.lang = {}
        this.currentLang = 'ru' // Русский по умолчанию
    }

    // Инициализация языка
    setupLanguage() {
        const langPath = path.join(__dirname, '..', 'lang', `${this.currentLang}.json`)
        
        // Языковые строки по умолчанию
        this.lang = {
            // Главная страница
            'index.microsoftLoginTitle': 'Вход через Microsoft',
            'index.microsoftLogoutTitle': 'Выход из Microsoft',
            'index.elybyLoginTitle': 'Вход через ely.by',
            
            // Кнопки
            'ui.play': 'ИГРАТЬ',
            'ui.playing': 'В ИГРЕ',
            'ui.loading': 'Загрузка...',
            'ui.settings': 'Настройки',
            'ui.login': 'Войти',
            'ui.logout': 'Выйти',
            
            // Авторизация
            'auth.microsoft': 'Microsoft',
            'auth.elyby': 'ely.by (Offline)',
            'auth.selectType': 'Выберите тип авторизации',
            
            // Статусы
            'status.ready': 'Готов к запуску',
            'status.downloading': 'Загрузка файлов...',
            'status.installing': 'Установка...',
            'status.checking': 'Проверка файлов...',
            
            // Версии
            'version.minecraft': 'Minecraft 1.20.1',
            'version.forge': 'Forge 47.3.0',
            
            // Ошибки
            'error.authFailed': 'Ошибка авторизации',
            'error.network': 'Ошибка сети',
            'error.launch': 'Ошибка запуска'
        }
        
        // Попытка загрузить файл языка
        try {
            if(fs.existsSync(langPath)) {
                const fileLang = JSON.parse(fs.readFileSync(langPath, 'utf-8'))
                this.lang = { ...this.lang, ...fileLang }
            }
        } catch(e) {
            console.warn('Не удалось загрузить файл языка, используем значения по умолчанию')
        }
    }

    // Получение строки
    query(str, placeholders = {}) {
        let result = this.lang[str] || str
        Object.entries(placeholders).forEach(([key, val]) => {
            result = result.replace(`{${key}}`, val)
        })
        return result
    }

    // Для EJS шаблонов
    queryEJS(str, placeholders = {}) {
        return this.query(str, placeholders)
    }

    // Для JS файлов
    queryJS(str, placeholders = {}) {
        return this.query(str, placeholders)
    }
}

module.exports = new LangLoader()
