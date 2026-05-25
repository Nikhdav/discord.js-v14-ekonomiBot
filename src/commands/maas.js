const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const db = require('croxydb');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('maaş')
        .setDescription('Günlük maaşınızı alırsınız.'),

    run: async (client, interaction) => {
        const maasMiktari = db.get(`ayar_maas_${interaction.guild.id}`) || 500; 
        const sonAlinma = db.get(`son_maas_${interaction.user.id}`);
        const beklemeSuresi = 1000 * 60 * 60 * 24; 

        if (sonAlinma !== null && beklemeSuresi - (Date.now() - sonAlinma) > 0) {
            const kalanZaman = Math.floor((beklemeSuresi - (Date.now() - sonAlinma)) / 1000);
            return interaction.reply({ content: `❌ Maaşınızı zaten aldınız! Tekrar almak için <t:${Math.floor(Date.now() / 1000) + kalanZaman}:R> beklemelisiniz.`, ephemeral: true });
        }

        db.add(`bakiye_${interaction.user.id}`, maasMiktari);
        db.set(`son_maas_${interaction.user.id}`, Date.now());

        // --- LOG SİSTEMİ ---
        const logKanalId = db.get(`eko_log_${interaction.guild.id}`);
        if (logKanalId) {
            const logKanal = interaction.guild.channels.cache.get(logKanalId);
            if (logKanal) {
                const logEmbed = new EmbedBuilder()
                    .setColor('Gold')
                    .setTitle('💰 Günlük Maaş Alındı')
                    .setDescription(`**Kullanıcı:** ${interaction.user} (\`${interaction.user.id}\`)\n**Aldığı Maaş:** \`${maasMiktari.toLocaleString()} TL\``)
                    .setTimestamp();
                logKanal.send({ embeds: [logEmbed] }).catch(() => {});
            }
        }

        const embed = new EmbedBuilder()
            .setColor('Gold')
            .setDescription(`💵 Günlük **${maasMiktari} TL** maaşınızı başarıyla aldınız!\nCüzdanınıza eklendi.`);

        return interaction.reply({ embeds: [embed] });
    }
};