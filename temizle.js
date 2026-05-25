// const { REST, Routes } = require('discord.js');
// const config = require('./config.js'); 

// const rest = new REST({ version: '10' }).setToken(config.token);

// (async () => {
//     try {
//         console.log('🔄 Eski slash komutları Discord API\'sinden siliniyor...');

//         // Küresel komutları sıfırla
//         await rest.put(Routes.applicationCommands(config.clientId || "id_yaz"), { body: [] });
        
//         console.log('✅ Tüm eski kalıntı komutlar başarıyla temizlendi!');
//         // process.exit(0); -> Windows'ta çökme uyarısı vermemesi için bunu sildik knk
//     } catch (error) {
//         console.error('Komutlar silinirken hata oluştu:', error);
//     }
// })();

// // Bu dosya sadece slash komutlarının Discord API'sindeki eski kalıntılarını temizlemek içindir. Çalıştırdıktan sonra silinebilir veya tekrar kullanılabilir.
// // node temizle.js komutuyla çalıştırabilirsiniz. 
// //Çalıştırdıktan sonra dosyayı silin veya yorum satırına alın.