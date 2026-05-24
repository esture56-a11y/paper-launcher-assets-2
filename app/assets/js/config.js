// Конфигурация лаунчера Paper Launcher
// Фиксированная версия Minecraft 1.20.1 с Forge

module.exports = {
    // Название лаунчера
    launcherName: 'Paper Launcher',
    
    // Версия лаунчера
    launcherVersion: '1.0.0',
    
    // Фиксированная версия Minecraft
    minecraftVersion: '1.20.1',
    
    // Версия Forge для 1.20.1
    forgeVersion: '47.3.0',
    
    // URL для загрузки Forge
    forgeUrl: 'https://maven.minecraftforge.net/net/minecraftforge/forge/',
    
    // URL дистрибутива (можно настроить свой сервер)
    distributionUrl: 'https://raw.githubusercontent.com/yourusername/PaperLauncher/master/distribution.json',
    
    // Путь к данным лаунчера
    dataPath: './data',
    
    // Настройки авторизации
    auth: {
        // Microsoft Azure Client ID (замените на свой)
        azureClientId: 'YOUR_AZURE_CLIENT_ID',
        
        // Ely.by API настройки
        elyby: {
            enabled: true,
            apiUrl: 'https://authserver.ely.by/api/1.1',
            skinsUrl: 'https://skinsystem.ely.by/skins'
        }
    },
    
    // Настройки Discord RPC
    discord: {
        clientId: 'YOUR_DISCORD_CLIENT_ID',
        largeImageKey: 'paperlauncher',
        largeImageText: 'Paper Launcher'
    },
    
    // Настройки окна
    window: {
        width: 980,
        height: 552,
        minWidth: 800,
        minHeight: 450
    },
    
    // Цветовая тема
    theme: {
        primary: '#6366f1',      // Индиго
        secondary: '#8b5cf6',    // Фиолетовый
        accent: '#3b82f6',       // Синий
        background: '#0f0f1a',   // Тёмный фон
        surface: '#1a1a2e',      // Поверхность
        text: '#ffffff',
        textSecondary: '#a0a0b0'
    }
}
