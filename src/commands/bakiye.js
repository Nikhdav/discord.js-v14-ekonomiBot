const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const db = require('croxydb');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('bakiye')
        .setDescription('Mevcut bakiyenizi veya başka birinin bakiyesini gösterir.')
        .addUserOption(option => option.setName('kullanici').setDescription('Bakiyesine bakmak istediğiniz kişi').setRequired(false)),

    run: async (client, interaction) => {
        const user = interaction.options.getUser('kullanici') || interaction.user;
        const bakiye = db.get(`bakiye_${user.id}`) || 0;

        const embed = new EmbedBuilder()
            .setColor('Green')
            .setAuthor({ name: user.tag, iconURL: user.displayAvatarURL({ dynamic: true }) })
            .setDescription(`💰 **Mevcut Bakiye:** \`${bakiye.toLocaleString()} TL\``);

        return interaction.reply({ embeds: [embed] });
    }
};