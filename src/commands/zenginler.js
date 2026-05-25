const { SlashCommandBuilder, EmbedBuilder, MessageFlags } = require('discord.js');
const db = require('croxydb');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('zenginler')
        .setDescription('Sunucudaki en zengin 10 kişiyi listeler.'),

    run: async (client, interaction) => {
        // bakiye ile başlayan tüm verileri güvenli bir şekilde çekiyoruz 
        const hepsi = db.all();
        
        // Eğer veritabanı tamamen boşsa array oluştururken hata vermesin
        if (!hepsi || typeof hepsi !== 'object') {
            return interaction.reply({ content: '📊 Henüz kimsede para yok!', flags: [MessageFlags.Ephemeral] });
        }

        // db.all() nesnesini döngüye sokabilmek için array'e çeviriyoruz ve bakiye_ olanları ayıklıyoruz
        const bakiyeVerileri = Object.keys(hepsi)
            .filter(key => key.startsWith('bakiye_'))
            .map(key => ({
                key: key,
                value: Number(hepsi[key])
            }));
        
        if (bakiyeVerileri.length === 0) {
            return interaction.reply({ content: '📊 Henüz kimsede para yok kanka!', flags: [MessageFlags.Ephemeral] });
        }

        // Paraya göre en yüksekten en düşüğe doğru sırala ve ilk 10 kişiyi al
        const siralanmis = bakiyeVerileri.sort((a, b) => b.value - a.value).slice(0, 10);

        let tablo = '';
        siralanmis.forEach((veri, index) => {
            const userId = veri.key.replace('bakiye_', '');
            let madalya = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '👤';
            tablo += `${madalya} **${index + 1}.** <@${userId}> — \`${veri.value.toLocaleString()} TL\`\n`;
        });

        const embed = new EmbedBuilder()
            .setTitle('🏆 En Zenginler Tablosu')
            .setColor('Yellow')
            .setDescription(tablo)
            .setTimestamp();

        return interaction.reply({ embeds: [embed] });
    }
};