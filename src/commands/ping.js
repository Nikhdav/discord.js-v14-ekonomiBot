const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Botun anlık gecikme sürelerini (ping) gösterir.'),

    run: async (client, interaction) => {
        const baslangic = Date.now();
        
      
        await interaction.reply({ content: '🏓 Ping ölçülüyor...', withResponse: true });
        
        const bitis = Date.now();
        const mesajPing = bitis - baslangic;
        const apiPing = Math.round(client.ws.ping);

        let embedRenk = 'Green';
        if (apiPing > 150) embedRenk = 'Orange';
        if (apiPing > 250) embedRenk = 'Red';

        const embed = new EmbedBuilder()
            .setColor(embedRenk)
            .setTitle('🏓 Pong!')
            .addFields(
                { name: '🌐 Mesaj Gecikmesi:', value: `\`${mesajPing}ms\``, inline: true },
                { name: '🤖 Discord API Gecikmesi:', value: `\`${apiPing}ms\``, inline: true }
            )
            .setTimestamp();

        return interaction.editReply({ content: null, embeds: [embed] });
    }
};