const { ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder } = require('discord.js');
const { getConfig } = require('../../config/configManager');

module.exports = {
    name: 'reporte',
    description: 'Envía un reporte a los moderadores.',
    usage: '!reporte [texto opcional]',
    async execute(message, args, client) {
        if (args.length > 0) {
            const texto = args.join(' ');
            const canalId = getConfig('REPORTES_CHANNEL_ID');
            if (!canalId) {
                return message.reply('⚠️ El canal de reportes no está configurado. Un administrador debe usar `!setcanal reportes <ID>`.');
            }

            const channel = client.channels.cache.get(canalId);
            if (channel) {
                const embed = new EmbedBuilder()
                    .setTitle('🚨 Nuevo Reporte')
                    .setDescription(texto)
                    .setColor('#0033A0')
                    .setAuthor({ name: message.author.tag, iconURL: message.author.displayAvatarURL() })
                    .setFooter({ text: `ID del Autor: ${message.author.id}` })
                    .setTimestamp();

                const sentMsg = await channel.send({ embeds: [embed] });

                // Agregamos las reacciones
                await sentMsg.react('✅');
                await sentMsg.react('➖');
                await sentMsg.react('❌');

                return message.reply('✅ Tu reporte ha sido recibido y será procesado.');
            } else {
                return message.reply('⚠️ No se pudo encontrar el canal configurado. Contacte a un administrador.');
            }
        }

        const embed = new EmbedBuilder()
            .setTitle('🚨 Reportes')
            .setDescription('Haz clic en el botón de abajo para abrir el formulario y enviar un reporte a los moderadores y administradores.')
            .setColor('#0033A0');

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId('btn_reporte')
                .setLabel('Enviar Reporte')
                .setStyle(ButtonStyle.Danger)
                .setEmoji('🚨')
        );

        message.reply({ embeds: [embed], components: [row] });
    }
};
