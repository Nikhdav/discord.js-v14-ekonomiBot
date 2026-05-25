const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const db = require('croxydb');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('para-gönder')
        .setDescription('Başka bir kullanıcıya para gönderirsiniz.')
        .addUserOption(option => option.setName('kullanici').setDescription('Para göndereceğiniz kişi').setRequired(true))
        .addIntegerOption(option => option.setName('miktar').setDescription('Gönderilecek tutar').setRequired(true).setMinValue(1)),

    run: async (client, interaction) => {
        const hedef = interaction.options.getUser('kullanici');
        const miktar = interaction.options.getInteger('miktar');
        
        if (hedef.id === interaction.user.id) return interaction.reply({ content: '❌ Kendinize para gönderemezsiniz!', ephemeral: true });
        if (hedef.bot) return interaction.reply({ content: '❌ Botlara para gönderemezsiniz!', ephemeral: true });

        const benimParam = db.get(`bakiye_${interaction.user.id}`) || 0;
        if (benimParam < miktar) return interaction.reply({ content: `❌ Yeterli bakiyeniz yok! Mevcut paranız: **${benimParam} TL**`, ephemeral: true });

        // Parayı transfer et
        db.subtract(`bakiye_${interaction.user.id}`, miktar);
        db.add(`bakiye_${hedef.id}`, miktar);

        // --- LOG SİSTEMİ ---
        const logKanalId = db.get(`eko_log_${interaction.guild.id}`);
        if (logKanalId) {
            const logKanal = interaction.guild.channels.cache.get(logKanalId);
            if (logKanal) {
                const logEmbed = new EmbedBuilder()
                    .setColor('Blue')
                    .setTitle('💸 Kullanıcı Transferi Gerçekleşti')
                    .setDescription(`**Gönderen:** ${interaction.user} (\`${interaction.user.id}\`)\n**Alıcı:** ${hedef} (\`${hedef.id}\`)\n**Gönderilen Miktar:** \`${miktar.toLocaleString()} TL\``)
                    .setTimestamp();
                logKanal.send({ embeds: [logEmbed] }).catch(() => {});
            }
        }

        const embed = new EmbedBuilder()
            .setColor('Blue')
            .setDescription(`💸 Başarıyla ${hedef} adlı kullanıcıya **${miktar} TL** gönderdiniz!\n\nKalan Bakiyeniz: \`${(benimParam - miktar).toLocaleString()} TL\``);

        return interaction.reply({ embeds: [embed] });
    }
};