const { EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'doctrina',
    description: 'Muestra la base documental y propuestas del colectivo.',
    usage: '!doctrina',
    execute(message) {
        const embed = new EmbedBuilder()
            .setTitle('📖 Doctrina de La Vanguardia – Acción y Patria')
            .setColor('#0033A0')
            .setDescription('La Vanguardia es un colectivo político nacionalista cuyo objetivo principal es la defensa de la patria, el orden y la disciplina.')
            .addFields(
                { name: '🏛️ Propuestas', value: 'Consulta nuestras propuestas para el desarrollo nacional en el siguiente documento:\n[**Programa y Principios (PDF)**](https://cdn.discordapp.com/attachments/1460711322487488706/1482214055220478104/PROGRAMA_Y_PRINCIPIOS_VANGUARDIA-ACCION_Y_PATRIA_3.pdf?ex=6a3e9628&is=6a3d44a8&hm=4da8b5e5e8aafe4bda46dc9034093bb280008f877dbbeaeeec98bec2273dc6e2&).' },
                { name: '📜 Manifiesto', value: '*Próximamente...*' },
                { name: '📚 Historia', value: '*Próximamente...*' }
            )
            .setFooter({ text: 'Por la Nación y la Patria', iconURL: message.client.user.displayAvatarURL() })
            .setTimestamp();

        message.reply({ embeds: [embed] });
    }
};
