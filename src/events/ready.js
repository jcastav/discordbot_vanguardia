const { Events } = require('discord.js');

module.exports = {
    name: Events.ClientReady,
    once: true,
    execute(client) {
        console.log(`[SISTEMA] Conectado exitosamente como ${client.user.tag}`);
        console.log(`[SISTEMA] La Vanguardia - Acción y Patria Bot Operativo.`);
    },
};
