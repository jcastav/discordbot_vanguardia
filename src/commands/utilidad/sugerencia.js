const { ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder } = require('discord.js');
const { getConfig } = require('../../config/configManager');

module.exports = {
    name: 'sugerencia',
    description: 'Envía una sugerencia a la administración.',
    usage: '!sugerencia [texto opcional]',
    async execute(message, args, client) {
        if (args.length > 0) {
            const texto = args.join(' ');
            const canalId = getConfig('SUGERENCIAS_CHANNEL_ID');
            if (!canalId) {
                return message.reply('⚠️ El canal de sugerencias no está configurado. Un administrador debe usar `!setcanal sugerencias <ID>`.');
            }
            
            const channel = client.channels.cache.get(canalId);
            if (channel) {
                const embed = new EmbedBuilder()
                    .setTitle('Nueva Sugerencia')
                    .setDescription(texto)
                    .setColor('#0033A0')
                    .setAuthor({ name: message.author.tag, iconURL: message.author.displayAvatarURL() })
                    .setFooter({ text: `ID del Autor: ${message.author.id}` })
                    .setTimestamp();
                    
                const sentMsg = await channel.send({ embeds: [embed] });
                
                // Agregamos las reacciones solicitadas
                await sentMsg.react('✅');
                await sentMsg.react('➖');
                await sentMsg.react('❌');

                return message.reply('✅ Tu sugerencia ha sido recibida con éxito.');
            } else {
                return message.reply('⚠️ No se pudo encontrar el canal configurado. Contacte a un administrador.');
            }
        }

        const embed = new EmbedBuilder()
            .setTitle('Sugerencias')
            .setDescription('Haz clic en el botón de abajo para abrir el formulario y enviar una sugerencia al canal de sugerencias.')
            .setColor('#0033A0');

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId('btn_sugerencia')
                .setLabel('Enviar Sugerencia')
                .setStyle(ButtonStyle.Primary)
                .setEmoji('📝')
        );

        message.reply({ embeds: [embed], components: [row] });
    }
};
