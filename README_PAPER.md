# Paper Launcher

**Minecraft 1.20.1 Forge Launcher с поддержкой ely.by**

## Особенности

- 🎮 **Фиксированная версия Minecraft 1.20.1 с Forge 47.3.0**
- 🔐 **Два типа авторизации:**
  - Microsoft (официальная)
  - ely.by (offline режим)
- 🎨 **Современный тёмный UI** с синими/фиолетовыми акцентами
- ⚡ **Плавные анимации** и красивый дизайн
- 🚀 **Автоматическая загрузка** Forge и зависимостей

## Установка

### Требования

- Node.js 22.x
- npm или yarn
- Java 8 или выше (для запуска Minecraft)

### Шаги установки

1. **Клонируйте репозиторий:**
```bash
git clone https://github.com/yourusername/PaperLauncher.git
cd PaperLauncher
```

2. **Установите зависимости:**
```bash
npm install
```

3. **Настройте конфигурацию:**

Откройте файл `app/assets/js/config.js` и измените следующие значения:

```javascript
auth: {
    azureClientId: 'YOUR_AZURE_CLIENT_ID', // Ваш Azure Client ID
    elyby: {
        enabled: true,
        apiUrl: 'https://authserver.ely.by/api/1.1',
        skinsUrl: 'https://skinsystem.ely.by/skins'
    }
}
```

4. **Запустите лаунчер:**

**В режиме разработки:**
```bash
npm start
```

**Сборка для релиза:**
```bash
# Windows
npm run dist:win

# macOS
npm run dist:mac

# Linux
npm run dist:linux
```

## Структура проекта

```
PaperLauncher/
├── app/
│   ├── app.ejs              # Главный HTML шаблон
│   └── assets/
│       ├── css/
│       │   └── main.css     # Основные стили
│       ├── images/
│       │   ├── backgrounds/ # Фоны
│       │   └── icon.png     # Иконка
│       └── js/
│           ├── auth.js          # Авторизация
│           ├── config.js        # Конфигурация
│           ├── distromanager.js # Управление версиями
│           ├── ipcconstants.js  # IPC константы
│           ├── isdev.js         # Проверка режима разработки
│           ├── langloader.js    # Локализация
│           └── preloader.js     # Preloader
├── index.js                 # Главный процесс Electron
└── package.json            # Зависимости
```

## Настройка Azure Client ID

Для работы Microsoft авторизации вам нужно получить Azure Client ID:

1. Перейдите на [Azure Portal](https://portal.azure.com/)
2. Создайте новую регистрацию приложения
3. Скопируйте Application (client) ID
4. Вставьте его в `config.js`

## Настройка ely.by

Авторизация через ely.by работает автоматически. Просто введите логин и пароль от вашего аккаунта ely.by.

## Изменение версии Minecraft

Для изменения версии отредактируйте `app/assets/js/config.js`:

```javascript
minecraftVersion: '1.20.1',  // Версия Minecraft
forgeVersion: '47.3.0',      // Версия Forge
```

## Лицензия

UNLICENSED

## Контакты

- GitHub: [@yourusername](https://github.com/yourusername)
- Issues: [GitHub Issues](https://github.com/yourusername/PaperLauncher/issues)
