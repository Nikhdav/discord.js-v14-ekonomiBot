const { REST, Routes, ActivityType } = require('discord.js');

module.exports = {
    name: 'ready',
    once: true,
    async execute(client) {
        console.log(`✅ ${client.user.tag} olarak giriş yapıldı! Ekonomi sistemi aktif.`);
        client.user.setActivity('Ekonomi Piyasasını', { type: ActivityType.Watching });

        const commands = client.commands.map(cmd => cmd.data.toJSON());
        const rest = new REST({ version: '10' }).setToken(client.config.token);

        try {
            await rest.put(
                Routes.applicationCommands(client.user.id),
                { body: commands },
            );
            console.log('✅ Slash komutları başarıyla yüklendi.');
        } catch (error) {
            console.error(error);
        }
    },
};