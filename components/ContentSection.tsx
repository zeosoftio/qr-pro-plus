"use client";

export function ContentSection() {
  return (
    <div className="mt-12 space-y-12">
      {/* Features Section */}
      <section className="rounded-2xl border border-slate-200/50 bg-white/50 p-8 backdrop-blur-sm dark:border-slate-800/50 dark:bg-slate-900/50">
        <h2 className="mb-6 text-2xl font-bold text-slate-900 dark:text-slate-50">
          Özellikler
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Sınırsız QR Kod",
              description: "İstediğiniz kadar QR kod oluşturun. Hiçbir limit yok.",
              icon: "∞",
            },
            {
              title: "Özelleştirilebilir",
              description: "Renkler, boyut ve logo ile QR kodunuzu kişiselleştirin.",
              icon: "🎨",
            },
            {
              title: "Yüksek Kalite",
              description: "Yüksek çözünürlüklü PNG formatında indirin.",
              icon: "📱",
            },
            {
              title: "Logo Desteği",
              description: "QR kodunuzun ortasına logo veya ikon ekleyin.",
              icon: "🖼️",
            },
            {
              title: "Hızlı ve Kolay",
              description: "Saniyeler içinde profesyonel QR kodlar oluşturun.",
              icon: "⚡",
            },
            {
              title: "Ücretsiz",
              description: "Temel özellikler tamamen ücretsiz, kayıt gerekmez.",
              icon: "🆓",
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="rounded-xl border border-slate-200/50 bg-white/50 p-6 backdrop-blur-sm transition-all hover:border-blue-300 hover:shadow-md dark:border-slate-800/50 dark:bg-slate-800/50 dark:hover:border-blue-700"
            >
              <div className="mb-3 text-3xl">{feature.icon}</div>
              <h3 className="mb-2 font-semibold text-slate-900 dark:text-slate-50">
                {feature.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How to Use Section */}
      <section className="rounded-2xl border border-slate-200/50 bg-white/50 p-8 backdrop-blur-sm dark:border-slate-800/50 dark:bg-slate-900/50">
        <h2 className="mb-6 text-2xl font-bold text-slate-900 dark:text-slate-50">
          Nasıl Kullanılır?
        </h2>
        <div className="space-y-4">
          {[
            {
              step: 1,
              title: "İçeriğinizi Girin",
              description:
                "QR kod oluşturmak istediğiniz metin, URL, WiFi bilgisi veya diğer verileri yukarıdaki alana girin.",
            },
            {
              step: 2,
              title: "Özelleştirin",
              description:
                "QR kodunuzun boyutunu, renklerini ayarlayın ve isterseniz logo ekleyin.",
            },
            {
              step: 3,
              title: "İndirin",
              description:
                "Oluşturulan QR kodunuzu PNG formatında indirin ve kullanın.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="flex gap-4 rounded-xl border border-slate-200/50 bg-white/50 p-6 backdrop-blur-sm dark:border-slate-800/50 dark:bg-slate-800/50"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 text-lg font-bold text-white">
                {item.step}
              </div>
              <div>
                <h3 className="mb-1 font-semibold text-slate-900 dark:text-slate-50">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* QR Code Types Section */}
      <section className="rounded-2xl border border-slate-200/50 bg-white/50 p-8 backdrop-blur-sm dark:border-slate-800/50 dark:bg-slate-900/50">
        <h2 className="mb-6 text-2xl font-bold text-slate-900 dark:text-slate-50">
          QR Kod Türleri
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            {
              type: "URL",
              format: "https://example.com",
              description: "Web sitelerine yönlendirme için kullanılır.",
            },
            {
              type: "WiFi",
              format: "WIFI:T:WPA;S:Network;P:Password;;",
              description: "WiFi ağ bilgilerini paylaşmak için kullanılır.",
            },
            {
              type: "Telefon",
              format: "tel:+905551234567",
              description: "Doğrudan arama yapmak için telefon numarası.",
            },
            {
              type: "E-posta",
              format: "mailto:info@example.com",
              description: "E-posta göndermek için kullanılır.",
            },
            {
              type: "SMS",
              format: "sms:+905551234567:Mesaj",
              description: "SMS göndermek için kullanılır.",
            },
            {
              type: "Metin",
              format: "Herhangi bir metin",
              description: "Düz metin içeriği için kullanılır.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="rounded-xl border border-slate-200/50 bg-white/50 p-5 backdrop-blur-sm dark:border-slate-800/50 dark:bg-slate-800/50"
            >
              <h3 className="mb-2 font-semibold text-slate-900 dark:text-slate-50">
                {item.type}
              </h3>
              <code className="mb-2 block rounded bg-slate-100 px-2 py-1 text-xs text-slate-800 dark:bg-slate-900 dark:text-slate-200">
                {item.format}
              </code>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="rounded-2xl border border-slate-200/50 bg-white/50 p-8 backdrop-blur-sm dark:border-slate-800/50 dark:bg-slate-900/50">
        <h2 className="mb-6 text-2xl font-bold text-slate-900 dark:text-slate-50">
          Sık Sorulan Sorular
        </h2>
        <div className="space-y-4">
          {[
            {
              question: "QR kodlar ücretsiz mi?",
              answer:
                "Evet, temel QR kod oluşturma özellikleri tamamen ücretsizdir. Kayıt olmadan kullanabilirsiniz.",
            },
            {
              question: "Hangi formatlarda indirebilirim?",
              answer:
                "Şu anda PNG formatında yüksek kaliteli QR kodlar indirebilirsiniz. SVG ve PDF formatları yakında eklenecek.",
            },
            {
              question: "Logo eklemek ücretsiz mi?",
              answer:
                "Evet, temel logo ekleme özelliği ücretsizdir. Pro plan ile daha fazla özelleştirme seçeneği sunulmaktadır.",
            },
            {
              question: "QR kodlarım güvende mi?",
              answer:
                "Evet, tüm QR kodlar tarayıcınızda oluşturulur ve hiçbir veri sunucularımıza gönderilmez. Gizliliğiniz korunur.",
            },
            {
              question: "Toplu QR kod oluşturabilir miyim?",
              answer:
                "Toplu QR kod oluşturma özelliği Pro plan ile mevcuttur. API erişimi de dahildir.",
            },
          ].map((faq, index) => (
            <details
              key={index}
              className="group rounded-xl border border-slate-200/50 bg-white/50 p-5 backdrop-blur-sm transition-all hover:border-blue-300 dark:border-slate-800/50 dark:bg-slate-800/50 dark:hover:border-blue-700"
            >
              <summary className="cursor-pointer font-semibold text-slate-900 dark:text-slate-50">
                {faq.question}
              </summary>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Tips Section */}
      <section className="rounded-2xl border border-slate-200/50 bg-gradient-to-br from-blue-50 to-cyan-50 p-8 backdrop-blur-sm dark:from-blue-950/30 dark:to-cyan-950/30">
        <h2 className="mb-6 text-2xl font-bold text-slate-900 dark:text-slate-50">
          İpuçları ve Öneriler
        </h2>
        <ul className="space-y-3">
          {[
            "QR kodunuzun yeterince büyük olduğundan emin olun (en az 2x2 cm).",
            "Yüksek kontrast renkler kullanarak okunabilirliği artırın.",
            "Logo eklerken QR kodun %30'undan fazlasını kaplamayın.",
            "WiFi QR kodları için doğru formatı kullanın: WIFI:T:WPA;S:Network;P:Password;;",
            "URL'ler için https:// protokolünü kullanmayı unutmayın.",
            "QR kodunuzu test edin - farklı cihazlarda tarayın.",
          ].map((tip, index) => (
            <li
              key={index}
              className="flex items-start gap-3 rounded-lg bg-white/50 p-4 backdrop-blur-sm dark:bg-slate-800/50"
            >
              <span className="mt-0.5 text-blue-600 dark:text-blue-400">💡</span>
              <span className="text-sm text-slate-700 dark:text-slate-300">
                {tip}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
