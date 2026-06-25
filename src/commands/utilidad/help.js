const { EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'help',
    description: 'Muestra la lista de comandos disponibles o la información detallada de un comando en específico.',
    usage: '!help [comando]',
    execute(message, args, client) {
        const embed = new EmbedBuilder()
            .setColor('#0033A0')
            .setTimestamp();

        if (args.length === 0) {
            embed.setTitle('Lista de Comandos');
            embed.setDescription('Usa `!help <comando>` para ver la guía específica de uso de un comando.');
            
            const commands = Array.from(client.commands.values());
            let commandList = commands.map(cmd => `**!${cmd.name}**: ${cmd.description || 'Sin descripción específica.'}`).join('\n');
            
            embed.addFields({ name: 'Comandos Disponibles', value: commandList });
            return message.reply({ embeds: [embed] });
        } else {
            const commandName = args[0].toLowerCase();
            const command = client.commands.get(commandName);

            if (!command) {
                return message.reply('❌ No se encontró ese comando.');
            }

            embed.setTitle(`Comando: !${command.name}`);
            embed.addFields(
                { name: 'Descripción', value: command.description || 'Sin descripción detallada.' },
                { name: 'Uso Correcto', value: command.usage ? `\`${command.usage}\`` : `\`!${command.name}\`` }
            );
            return message.reply({ embeds: [embed] });
        }
    }
};
