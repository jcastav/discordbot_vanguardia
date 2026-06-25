const fs = require('fs');
const path = require('path');

const configPath = path.join(__dirname, 'config.json');

function loadConfig() {
    if (!fs.existsSync(configPath)) {
        fs.writeFileSync(configPath, JSON.stringify({}), 'utf-8');
    }
    const data = fs.readFileSync(configPath, 'utf-8');
    try {
        return JSON.parse(data || '{}');
    } catch (e) {
        return {};
    }
}

function saveConfig(config) {
    fs.writeFileSync(configPath, JSON.stringify(config, null, 2), 'utf-8');
}

function getConfig(key) {
    const config = loadConfig();
    return config[key];
}

function setConfig(key, value) {
    const config = loadConfig();
    config[key] = value;
    saveConfig(config);
}

module.exports = {
    getConfig,
    setConfig
};
