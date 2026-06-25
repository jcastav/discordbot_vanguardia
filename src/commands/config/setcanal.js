const { PermissionsBitField } = require('discord.js');
const { setConfig } = require('../../config/configManager');

module.exports = {
    name: 'setcanal',
    description: 'Configura el canal destino para sugerencias o reportes (Solo Administradores).',
    usage: '!setcanal <sugerencias|reportes> <ID_DEL_CANAL>',
    execute(message, args) {
        // Verificar si el usuario es Administrador
        if (!message.member.permissions.has(PermissionsBitField.Flags.Administrator)) {
            return message.reply('❌ No tienes permisos de Administrador para usar este comando.');
        }

        const tipo = args[0]?.toLowerCase();
        let canalId = args[1]?.replace(/[<#>]/g, ''); // Para que soporte si lo envían como #canal o pasen el ID puro

        if (!tipo || !canalId) {
            return message.reply('⚠️ Uso correcto: `!setcanal <sugerencias|reportes> <#canal|ID_DEL_CANAL>`');
        }

        const canal = message.guild.channels.cache.get(canalId);
        if (!canal) {
            return message.reply('❌ No se encontró el canal con ese ID en este servidor.');
        }

        if (tipo === 'sugerencias') {
            setConfig('SUGERENCIAS_CHANNEL_ID', canalId);
            return message.reply(`✅ Canal de **sugerencias** configurado exitosamente: <#${canalId}>`);
        } else if (tipo === 'reportes') {
            setConfig('REPORTES_CHANNEL_ID', canalId);
            return message.reply(`✅ Canal de **reportes** configurado exitosamente: <#${canalId}>`);
        } else {
            return message.reply('❌ Tipo de canal inválido. Usa `sugerencias` o `reportes`.');
        }
    }
};
