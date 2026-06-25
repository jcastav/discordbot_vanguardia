const { Events, ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder, EmbedBuilder } = require('discord.js');
const { getConfig } = require('../config/configManager');

module.exports = {
    name: Events.InteractionCreate,
    async execute(interaction, client) {
        if (interaction.isButton()) {
            if (interaction.customId === 'btn_sugerencia') {
                const modal = new ModalBuilder()
                    .setCustomId('modal_sugerencia')
                    .setTitle('Sugerencias');
                
                const sugerenciaInput = new TextInputBuilder()
                    .setCustomId('sugerencia_texto')
                    .setLabel('¿Cuál es tu sugerencia?')
                    .setStyle(TextInputStyle.Paragraph)
                    .setMaxLength(2000)
                    .setRequired(true);
                
                const actionRow = new ActionRowBuilder().addComponents(sugerenciaInput);
                modal.addComponents(actionRow);
                
                await interaction.showModal(modal);
            } else if (interaction.customId === 'btn_reporte') {
                const modal = new ModalBuilder()
                    .setCustomId('modal_reporte')
                    .setTitle('Reporte');
                
                const reporteInput = new TextInputBuilder()
                    .setCustomId('reporte_texto')
                    .setLabel('Describe el reporte a detalle')
                    .setStyle(TextInputStyle.Paragraph)
                    .setMaxLength(2000)
                    .setRequired(true);
                
                const actionRow = new ActionRowBuilder().addComponents(reporteInput);
                modal.addComponents(actionRow);
                
                await interaction.showModal(modal);
            }
        } else if (interaction.isModalSubmit()) {
            if (interaction.customId === 'modal_sugerencia') {
                const canalId = getConfig('SUGERENCIAS_CHANNEL_ID');
                if (!canalId) {
                    return interaction.reply({ content: '⚠️ El canal de sugerencias no está configurado. Un administrador debe usar `!setcanal sugerencias <ID>`.', ephemeral: true });
                }
                
                const texto = interaction.fields.getTextInputValue('sugerencia_texto');
                const channel = client.channels.cache.get(canalId);
                
                if (channel) {
                    const embed = new EmbedBuilder()
                        .setTitle('Nueva Sugerencia')
                        .setDescription(texto)
                        .setColor('#0033A0')
                        .setAuthor({ name: interaction.user.tag, iconURL: interaction.user.displayAvatarURL() })
                        .setFooter({ text: `ID del Autor: ${interaction.user.id}` })
                        .setTimestamp();
                        
                    const sentMsg = await channel.send({ embeds: [embed] });
                    await sentMsg.react('✅');
                    await sentMsg.react('➖');
                    await sentMsg.react('❌');

                    await interaction.reply({ content: 'Tu sugerencia ha sido recibida con éxito.', ephemeral: true });
                } else {
                    await interaction.reply({ content: '⚠️ No se pudo encontrar el canal configurado. Contacte a un administrador.', ephemeral: true });
                }
            } else if (interaction.customId === 'modal_reporte') {
                const canalId = getConfig('REPORTES_CHANNEL_ID');
                if (!canalId) {
                    return interaction.reply({ content: '⚠️ El canal de reportes no está configurado. Un administrador debe usar `!setcanal reportes <ID>`.', ephemeral: true });
                }
                
                const texto = interaction.fields.getTextInputValue('reporte_texto');
                const channel = client.channels.cache.get(canalId);
                
                if (channel) {
                    const embed = new EmbedBuilder()
                        .setTitle('🚨 Nuevo Reporte')
                        .setDescription(texto)
                        .setColor('#0033A0') // Azul profundo como solicitó el usuario
                        .setAuthor({ name: interaction.user.tag, iconURL: interaction.user.displayAvatarURL() })
                        .setFooter({ text: `ID del Autor: ${interaction.user.id}` })
                        .setTimestamp();
                        
                    const sentMsg = await channel.send({ embeds: [embed] });
                    await sentMsg.react('✅');
                    await sentMsg.react('➖');
                    await sentMsg.react('❌');

                    await interaction.reply({ content: 'Tu reporte ha sido recibido y será procesado.', ephemeral: true });
                } else {
                    await interaction.reply({ content: '⚠️ No se pudo encontrar el canal configurado. Contacte a un administrador.', ephemeral: true });
                }
            }
        }
    },
};
