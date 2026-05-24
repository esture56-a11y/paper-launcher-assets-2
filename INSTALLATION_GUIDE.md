# 📋 ПОШАГОВАЯ ИНСТРУКЦИЯ ПО НАСТРОЙКЕ PAPER LAUNCHER

## 🎯 Что было сделано

Лаунчер модифицирован из Helios Launcher в Paper Launcher со следующими изменениями:

1. ✅ **Фиксированная версия Minecraft 1.20.1 с Forge 47.3.0**
2. ✅ **Авторизация через Microsoft и ely.by**
3. ✅ **Переименование в "Paper Launcher"**
4. ✅ **Тёмная тема с синими/фиолетовыми акцентами**
5. ✅ **Плавные анимации и улучшенный UI**

---

## 📁 Изменённые и созданные файлы

### Конфигурационные файлы:
- `/workspace/package.json` - Обновлён с новыми зависимостями и настройками сборки
- `/workspace/app/assets/js/config.js` - **Главный конфиг** (требует настройки!)

### Файлы авторизации:
- `/workspace/app/assets/js/auth.js` - Система авторизации (Microsoft + ely.by)
- `/workspace/app/assets/js/ipcconstants.js` - IPC константы

### Файлы управления версиями:
- `/workspace/app/assets/js/distromanager.js` - Менеджер дистрибутива (фиксированная версия 1.20.1)

### UI файлы:
- `/workspace/app/assets/css/main.css` - Новые стили с тёмной темой
- `/workspace/app/app.ejs` - Главный HTML шаблон
- `/workspace/app/assets/js/preloader.js` - Preloader приложения

### Вспомогательные файлы:
- `/workspace/app/assets/js/langloader.js` - Загрузчик языков
- `/workspace/app/assets/js/isdev.js` - Проверка режима разработки
- `/workspace/index.js` - Обновлён главный процесс Electron

---

## 🔧 ПОШАГОВАЯ НАСТРОЙКА

### Шаг 1: Установка зависимостей

```bash
cd /workspace
npm install
```

### Шаг 2: Настройка Azure Client ID (для Microsoft авторизации)

1. Откройте файл `/workspace/app/assets/js/config.js`
2. Найдите строку:
   ```javascript
   azureClientId: 'YOUR_AZURE_CLIENT_ID',
   ```
3. Замените `YOUR_AZURE_CLIENT_ID` на ваш реальный Client ID из Azure Portal

**Как получить Azure Client ID:**
1. Перейдите на https://portal.azure.com/
2. Выберите "Azure Active Directory" → "Регистрация приложений"
3. Нажмите "Новая регистрация"
4. Скопируйте "ID приложения (клиент)"
5. Вставьте в config.js

### Шаг 3: Настройка иконки

Поместите файлы иконок в `/workspace/app/assets/images/`:
- `icon.png` - для Linux/macOS (512x512px рекомендуется)
- `icon.ico` - для Windows (256x256px рекомендуется)
- `icon.icns` - для macOS (можно создать из png)

### Шаг 4: Добавление фонов (опционально)

Поместите изображения фонов в `/workspace/app/assets/images/backgrounds/`

### Шаг 5: Запуск лаунчера

**Режим разработки:**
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

---

## 🎮 КАК ИСПОЛЬЗОВАТЬ

### Вход через Microsoft:
1. Выберите "Microsoft" на экране входа
2. Нажмите "Войти через Microsoft"
3. Авторизуйтесь в открывшемся окне браузера
4. После успешного входа откроется главный экран

### Вход через ely.by (offline режим):
1. Выберите "ely.by (Offline)" на экране входа
2. Введите имя пользователя и пароль от ely.by
3. Нажмите "Войти"
4. Скин загрузится автоматически из ely.by

### Запуск игры:
1. После входа нажмите большую кнопку "ИГРАТЬ"
2. Лаунчер проверит и загрузит необходимые файлы
3. Minecraft запустится с версией 1.20.1 и Forge

---

## ⚙️ КОНФИГУРАЦИЯ

### Изменение версии Minecraft/Forge

Откройте `/workspace/app/assets/js/config.js` и измените:

```javascript
minecraftVersion: '1.20.1',  // Версия Minecraft
forgeVersion: '47.3.0',      // Версия Forge
```

### Настройка цветов темы

В файле `/workspace/app/assets/css/main.css` найдите `:root` и измените цвета:

```css
--primary: #6366f1;        /* Основной цвет (индиго) */
--secondary: #8b5cf6;      /* Вторичный цвет (фиолетовый) */
--accent: #3b82f6;         /* Акцентный цвет (синий) */
```

### Настройка окна

В `/workspace/app/assets/js/config.js`:

```javascript
window: {
    width: 980,           // Ширина окна
    height: 552,          // Высота окна
    minWidth: 800,        // Минимальная ширина
    minHeight: 450        // Минимальная высота
}
```

---

## 📝 ВАЖНЫЕ ЗАМЕТКИ

1. **Автоматическая установка Forge**: При первом запуске лаунчер автоматически загрузит Forge 47.3.0 для Minecraft 1.20.1

2. **Сохранение аккаунтов**: Аккаунты сохраняются в localStorage браузера Electron

3. **Скины ely.by**: Для работы скинов ely.by требуется активный аккаунт на ely.by

4. **Java**: Для запуска Minecraft требуется установленная Java 8 или выше

5. **Дискорд RPC**: Для отображения статуса в Discord замените `YOUR_DISCORD_CLIENT_ID` в config.js

---

## 🐛 УСТРАНЕНИЕ ПРОБЛЕМ

### Лаунчер не запускается:
```bash
# Очистите кэш npm
npm cache clean --force

# Переустановите зависимости
rm -rf node_modules package-lock.json
npm install
```

### Ошибка авторизации Microsoft:
- Проверьте правильность Azure Client ID
- Убедитесь, что в Azure настроен redirect URI: `https://login.microsoftonline.com/common/oauth2/nativeclient`

### Ошибка авторизации ely.by:
- Проверьте логин и пароль
- Убедитесь в наличии подключения к интернету
- Проверьте статус серверов ely.by

### Игра не запускается:
- Убедитесь, что установлена Java
- Проверьте логи в консоли разработчика (Ctrl+Shift+I)

---

## 📞 ПОДДЕРЖКА

При возникновении проблем:
1. Проверьте логи в консоли (Ctrl+Shift+I)
2. Создайте issue на GitHub
3. Приложите версию лаунчера и операционную систему

---

**Версия лаунчера:** 1.0.0  
**Minecraft:** 1.20.1  
**Forge:** 47.3.0
