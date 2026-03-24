// 配置文件
const CONFIG = {
    // API 端点
    apiEndpoint: "https://api.gpt.ge/v1/images/generations",

    // 默认模型参数
    model: "nano-banana-pro",
    size: "4K",
    aspectRatio: "2:3",
    responseFormat: "url",

    // 本地存储键名
    storageKeys: {
        apiKey: "shizixiaobao_api_key"
    }
};

// 从本地存储获取 API Key
function getApiKey() {
    return localStorage.getItem(CONFIG.storageKeys.apiKey) || "";
}

// 保存 API Key 到本地存储
function saveApiKey(apiKey) {
    localStorage.setItem(CONFIG.storageKeys.apiKey, apiKey);
}

// 删除本地存储的 API Key
function deleteApiKey() {
    localStorage.removeItem(CONFIG.storageKeys.apiKey);
}