const { Events } = require('discord.js');

module.exports = {
    name: Events.MessageCreate,
    execute(message, client) {
        if (message.author.bot) return;
        if (!message.content.startsWith(client.prefix)) return;

        const args = message.content.slice(client.prefix.length).trim().split(/ +/);
        const commandName = args.shift().toLowerCase();

        const command = client.commands.get(commandName);

        if (!command) return;

        try {
            command.execute(message, args, client);
        } catch (error) {
            console.error(`[ERROR] Ocurrió un error ejecutando el comando ${commandName}:`, error);
            message.reply('Hubo un error al ejecutar ese comando.');
        }
    },
};
