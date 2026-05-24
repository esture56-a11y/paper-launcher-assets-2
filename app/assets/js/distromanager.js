// Менеджер дистрибутива для Paper Launcher
// Фиксированная версия Minecraft 1.20.1 с Forge

const { ipcRenderer } = require('electron')
const CONFIG = require('./config')

class DistroManager {
    constructor() {
        this.distribution = null
        this.minecraftVersion = CONFIG.minecraftVersion
        this.forgeVersion = CONFIG.forgeVersion
        this.isInitialized = false
    }

    // Инициализация дистрибутива
    async initialize() {
        if (this.isInitialized) return this.distribution

        try {
            // Создаём фиксированный дистрибутив для 1.20.1
            this.distribution = await this.createFixedDistro()
            this.isInitialized = true
            
            return this.distribution
        } catch (error) {
            console.error('Ошибка инициализации дистрибутива:', error)
            throw error
        }
    }

    // Создание фиксированного дистрибутива
    async createFixedDistro() {
        return {
            version: '1.0.0',
            name: 'Paper Launcher',
            description: 'Minecraft 1.20.1 с Forge',
            iconUrl: 'app/assets/images/icon.png',
            versions: [
                {
                    id: '1.20.1-forge',
                    name: 'Minecraft 1.20.1 (Forge)',
                    description: 'Фиксированная версия 1.20.1 с Forge 47.3.0',
                    minecraftVersion: this.minecraftVersion,
                    forgeVersion: this.forgeVersion,
                    type: 'release',
                    mainServer: {
                        id: 'paper-server',
                        name: 'Paper Server',
                        address: 'localhost:25565'
                    },
                    modules: await this.getRequiredModules()
                }
            ]
        }
    }

    // Получение необходимых модулей
    async getRequiredModules() {
        return [
            {
                id: 'net.minecraftforge:forge:1.20.1-47.3.0',
                name: 'Forge',
                type: 'ForgeHosted',
                artifact: {
                    size: 6500000,
                    MD5: '',
                    url: `${CONFIG.forgeUrl}1.20.1-47.3.0/forge-1.20.1-47.3.0-installer.jar`
                }
            },
            {
                id: 'com.mojang:minecraft:1.20.1',
                name: 'Minecraft',
                type: 'Minecraft',
                artifact: {
                    size: 15000000,
                    MD5: '',
                    url: ''
                }
            }
        ]
    }

    // Получение текущей версии
    getCurrentVersion() {
        return {
            id: '1.20.1-forge',
            name: 'Minecraft 1.20.1 (Forge)',
            minecraftVersion: this.minecraftVersion,
            forgeVersion: this.forgeVersion
        }
    }

    // Проверка необходимости обновления
    async checkUpdate() {
        // В фиксированной версии всегда возвращаем false
        return {
            available: false,
            currentVersion: '1.0.0',
            latestVersion: '1.0.0'
        }
    }

    // Загрузка файлов
    async downloadFiles(progressCallback) {
        try {
            // Симуляция прогресса загрузки
            let progress = 0
            const interval = setInterval(() => {
                progress += 10
                if (progress >= 100) {
                    clearInterval(interval)
                    progressCallback(100)
                } else {
                    progressCallback(progress)
                }
            }, 500)

            return true
        } catch (error) {
            console.error('Ошибка загрузки файлов:', error)
            throw error
        }
    }

    // Установка Forge
    async installForge(installPath) {
        const fs = require('fs-extra')
        const path = require('path')
        const { exec } = require('child_process')

        const forgeInstallerPath = path.join(installPath, 'forge-installer.jar')
        
        return new Promise((resolve, reject) => {
            // Запуск установщика Forge в тихом режиме
            exec(`java -jar "${forgeInstallerPath}" --installClient "${installPath}"`, 
                (error, stdout, stderr) => {
                    if (error) {
                        reject(error)
                    } else {
                        resolve(true)
                    }
                }
            )
        })
    }

    // Получение аргументов запуска
    getLaunchArguments(account) {
        return [
            '-Xmx2G',
            '-Xms1G',
            `-Djava.library.path=${path.join(CONFIG.dataPath, 'natives')}`,
            '-cp',
            this.getClasspath(),
            'net.minecraft.launchwrapper.Launch',
            '--username', account.username,
            '--version', `1.20.1-forge`,
            '--gameDir', CONFIG.dataPath,
            '--assetsDir', path.join(CONFIG.dataPath, 'assets'),
            '--assetIndex', '5',
            '--uuid', account.uuid,
            '--accessToken', account.accessToken,
            '--userType', 'mojang',
            '--tweakClass', 'net.minecraftforge.fml.common.launcher.FMLTweaker'
        ]
    }

    // Получение classpath
    getClasspath() {
        const path = require('path')
        const librariesPath = path.join(CONFIG.dataPath, 'libraries')
        const minecraftJar = path.join(CONFIG.dataPath, 'versions', '1.20.1', '1.20.1.jar')
        const forgeJar = path.join(CONFIG.dataPath, 'libraries', 'net', 'minecraftforge', 'forge', '1.20.1-47.3.0', 'forge-1.20.1-47.3.0.jar')
        
        return [librariesPath, minecraftJar, forgeJar].join(path.delimiter)
    }
}

// Экспорт экземпляра
module.exports = new DistroManager()
