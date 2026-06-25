const fs = require('fs');
const path = require('path');

module.exports = async (client) => {
    const commandsPath = path.join(__dirname, '../commands');
    if (!fs.existsSync(commandsPath)) {
        fs.mkdirSync(commandsPath, { recursive: true });
        return;
    }

    const commandDirs = fs.readdirSync(commandsPath);

    for (const dir of commandDirs) {
        const dirPath = path.join(commandsPath, dir);
        if(!fs.statSync(dirPath).isDirectory()) continue;
        const commandFiles = fs.readdirSync(dirPath).filter(file => file.endsWith('.js'));
        for (const file of commandFiles) {
            const command = require(path.join(dirPath, file));
            if (command.name) {
                client.commands.set(command.name, command);
            } else {
                console.warn(`[WARNING] El comando en ${file} falta la propiedad 'name'.`);
            }
        }
    }
};
