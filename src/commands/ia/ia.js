const Groq = require('groq-sdk');

module.exports = {
    name: 'ia',
    description: 'Realiza una consulta mediante Inteligencia Artificial.',
    usage: '!ia <pregunta>',
    async execute(message, args) {
        const apiKey = process.env.GROQ_API_KEY;
        if (!apiKey) {
            return message.reply('⚠️ La clave de API de Groq no está configurada en las variables de entorno.');
        }

        const prompt = args.join(' ');
        
        if (!prompt) {
            return message.reply('⚠️ Debes ingresar una pregunta. Uso: `!ia [tu_pregunta]`');
        }

        const progreso = await message.reply('⏳ Procesando consulta con IA (Llama 3)...');

        try {
            const groq = new Groq({ apiKey });
            const chatCompletion = await groq.chat.completions.create({
                messages: [
                    {
                        role: 'user',
                        content: prompt,
                    }
                ],
                model: 'llama-3.1-8b-instant',
            });

            const text = chatCompletion.choices[0]?.message?.content || "";

            if (!text || text.trim() === "") {
                return await progreso.edit('❌ Error: La API de Groq no devolvió ninguna respuesta (texto vacío). Inténtalo de nuevo.');
            }

            if (text.length > 2000) {
                const trunc = text.substring(0, 1993) + '...';
                await progreso.edit(trunc);
            } else {
                await progreso.edit(text);
            }
        } catch (error) {
            console.error('[ERROR IA GROQ]', error);
            await progreso.edit('❌ Hubo un error crítico al comunicarse con la IA de Groq. Esto puede deberse a que la API está saturada o la configuración es inválida.');
        }
    }
};
