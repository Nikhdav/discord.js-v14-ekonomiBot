const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder, MessageFlags } = require('discord.js');
const db = require('croxydb');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ekonomi')
        .setDescription('Ekonomi yönetim komutları (Sadece Yöneticiler)')
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .addSubcommand(subcommand =>
            subcommand
                .setName('para-ekle')
                .setDescription('Bir kullanıcıya sistemden karşılıksız para eklersiniz.')
                .addUserOption(option => option.setName('kullanici').setDescription('Para eklenecek kişi').setRequired(true))
                .addIntegerOption(option => option.setName('miktar').setDescription('Eklenecek tutar').setRequired(true).setMinValue(1)))
        .addSubcommand(subcommand =>
            subcommand
                .setName('para-sil')
                .setDescription('Bir kullanıcının hesabından para silersiniz.')
                .addUserOption(option => option.setName('kullanici').setDescription('Parası silinecek kişi').setRequired(true))
                .addIntegerOption(option => option.setName('miktar').setDescription('Silinecek tutar').setRequired(true).setMinValue(1)))
        .addSubcommand(subcommand =>
            subcommand
                .setName('maaş-belirle')
                .setDescription('Sunucudaki günlük maaş miktarını ayarlarsınız.')
                .addIntegerOption(option => option.setName('miktar').setDescription('Yeni günlük maaş tutarı').setRequired(true).setMinValue(1)))
        .addSubcommand(subcommand =>
            subcommand
                .setName('log-ayarla')
                .setDescription('Ekonomi ve transfer loglarının akacağı kanalı belirler.')
                .addChannelOption(option => option.setName('kanal').setDescription('Log kanalı').setRequired(true))),

    run: async (client, interaction) => {
        const altKomut = interaction.options.getSubcommand();
        const logKanalId = db.get(`eko_log_${interaction.guild.id}`);
        const logKanal = logKanalId ? interaction.guild.channels.cache.get(logKanalId) : null;

        if (altKomut === 'log-ayarla') {
            const kanal = interaction.options.getChannel('kanal');
            if (kanal.type !== 0) return interaction.reply({ content: '❌ Metin kanalı seçmelisiniz kanka!', flags: [MessageFlags.Ephemeral] });

            db.set(`eko_log_${interaction.guild.id}`, kanal.id);
            return interaction.reply({ content: `✅ **Ekonomi Log Kanalı** başarıyla ${kanal} olarak ayarlandı!` });
        }

        if (altKomut === 'para-ekle') {
            const hedef = interaction.options.getUser('kullanici');
            const miktar = interaction.options.getInteger('miktar');
            
            db.add(`bakiye_${hedef.id}`, miktar);
            const yeniBakiye = db.get(`bakiye_${hedef.id}`);
            
            if (logKanal) {
                const embed = new EmbedBuilder()
                    .setColor('Green')
                    .setTitle('📥 Kasadan Para Eklendi (Admin)')
                    .setDescription(`**Yetkili:** ${interaction.user}\n**Alıcı:** ${hedef}\n**Eklenen Miktar:** \`${miktar.toLocaleString()} TL\``)
                    .setTimestamp();
                logKanal.send({ embeds: [embed] }).catch(() => {});
            }

            return interaction.reply({ content: `✅ ${hedef} kullanıcısına başarıyla **${miktar} TL** eklendi.` });
        }

       
        if (altKomut === 'para-sil') {
            const hedef = interaction.options.getUser('kullanici');
            const miktar = interaction.options.getInteger('miktar');
            
            const mevcutbakiye = db.get(`bakiye_${hedef.id}`);
            const mevcut = mevcutbakiye ? Number(mevcutbakiye) : 0;

            if (mevcut < miktar) {
                return interaction.reply({ 
                    content: `❌ Bu kullanıcının zaten o kadar parası yok. Sadece ${mevcut} TL'si var.`, 
                    flags: [MessageFlags.Ephemeral] 
                });
            }

           
            const yeniBakiye = mevcut - miktar;

            if (yeniBakiye === 0) {
                // Eğer parası tamamen bittiyse veritabanından kaydı direkt siliyoruz (en temizi)
                db.delete(`bakiye_${hedef.id}`);
            } else {
                // Hata vermemesi için db.set ile yeni değeri üzerine yazıyoruz
                db.set(`bakiye_${hedef.id}`, yeniBakiye);
            }

            if (logKanal) {
                const embed = new EmbedBuilder()
                    .setColor('Red')
                    .setTitle('📤 Hesaptan Para Silindi (Admin)')
                    .setDescription(`**Yetkili:** ${interaction.user}\n**Kullanıcı:** ${hedef}\n**Silinen Miktar:** \`${miktar.toLocaleString()} TL\`\n**Kalan Bakiyesi:** \`${yeniBakiye.toLocaleString()} TL\``)
                    .setTimestamp();
                logKanal.send({ embeds: [embed] }).catch(() => {});
            }

            return interaction.reply({ content: `✅ ${hedef} kullanıcısından **${miktar} TL** silindi. Kalan parası: **${yeniBakiye} TL**` });
        }

        if (altKomut === 'maaş-belirle') {
            const yeniMaas = interaction.options.getInteger('miktar');
            db.set(`ayar_maas_${interaction.guild.id}`, yeniMaas);
            
            return interaction.reply({ content: `✅ Sunucu günlük maaşı **${yeniMaas} TL** olarak güncellendi!` });
        }
    }
};