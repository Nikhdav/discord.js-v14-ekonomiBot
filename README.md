# 💰 Discord Ekonomi Botu (v14)

QuickDB veya MongoDB gibi harici veritabanlarına ihtiyaç duymadan, yerel olarak ultra hızlı çalışan `croxydb` tabanlı, tamamen Slash (`/`) komutlarıyla donatılmış gelişmiş bir ekonomi ve finansal yönetim botu.

---

## ✨ Özellikler

* **Modern Altyapı:** Discord.js v14'ün en güncel standartlarına (`flags`, `withResponse`) tam uyumlu.
* **Slash Komutları:** Sunucu önbelleğini yormayan, tamamen entegre entegrasyon destekli komut yapısı.
* **Gelişmiş Log Sistemi:** Kim para gönderdi, kim maaş aldı, yetkililer kime ne kadar müdahale etti saniye saniye şık embedler ile loglanır.
* **Akıllı Veritabanı Yönetimi:** Sıfıra düşen bakiyeleri otomatik temizleyerek JSON dosyasını şişirmeyen optimize mekanizma.

---

## 📁 Klasör Yapısı

```text
ekonomi-botu/
├── index.js
├── config.js
├── package.json
└── src/
    ├── events/
    │   ├── ready.js
    │   └── interactionCreate.js
    └── commands/
        ├── bakiye.js
        ├── para-gonder.js
        ├── maas.js
        ├── zenginler.js
        ├── ping.js
        └── admin.js

