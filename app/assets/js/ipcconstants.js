// IPC константы для Paper Launcher
// Константы для межпроцессного взаимодействия

module.exports = {
    // Microsoft авторизация
    MSFT_OPCODE: {
        OPEN_LOGIN: 'msftAuthOpenLogin',
        OPEN_LOGOUT: 'msftAuthOpenLogout',
        REPLY_LOGIN: 'msftAuthReplyLogin',
        REPLY_LOGOUT: 'msftAuthReplyLogout'
    },
    
    MSFT_REPLY_TYPE: {
        SUCCESS: 'success',
        ERROR: 'error'
    },
    
    MSFT_ERROR: {
        ALREADY_OPEN: 'alreadyOpen',
        NOT_FINISHED: 'notFinished'
    },
    
    // Ely.by авторизация
    ELYBY_OPCODE: {
        OPEN_LOGIN: 'elybyAuthOpenLogin',
        OPEN_LOGOUT: 'elybyAuthOpenLogout',
        REPLY_LOGIN: 'elybyAuthReplyLogin',
        REPLY_LOGOUT: 'elybyAuthReplyLogout'
    },
    
    ELYBY_REPLY_TYPE: {
        SUCCESS: 'success',
        ERROR: 'error'
    },
    
    // Оболочка (shell) операции
    SHELL_OPCODE: {
        TRASH_ITEM: 'trashItem'
    },
    
    // Azure Client ID (будет заменён на значение из конфига)
    AZURE_CLIENT_ID: process.env.AZURE_CLIENT_ID || 'YOUR_AZURE_CLIENT_ID'
}
