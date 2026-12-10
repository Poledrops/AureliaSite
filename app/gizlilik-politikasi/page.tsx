import type { Metadata } from "next";
import type { ReactNode } from "react";

import { contactEmail, developerName, packageName, siteName } from "@/lib/content";

export const metadata: Metadata = {
  title: `Gizlilik Politikası · ${siteName}`,
  description: `${siteName} uygulamasının gizlilik politikası.`,
};

type PolicySection = {
  id: string;
  title: string;
  content: ReactNode;
};

// The table of contents is generated from this list, so the order here is the reading order.
const policySections: readonly PolicySection[] = [
  {
    id: "kapsam",
    title: "Kapsam",
    content: (
      <p>Bu politika, {siteName} mobil uygulamasını kullanırken verilerin nasıl ele alındığını açıklar.</p>
    ),
  },
  {
    id: "toplanan-veriler",
    title: "Toplanan veriler",
    content: (
      <>
        <p>
          Geliştirici kişisel verilerinizi toplamaz; uygulama hesap gerektirmez ve geliştiriciye ait bir sunucuya
          veri göndermez. Ancak uygulama, Google’ın reklam hizmeti Google AdMob ile reklam gösterir ve bu hizmet
          cihazınızdan bazı verileri toplar (bkz. <a href="#reklam-ve-analitik">Reklam ve analitik</a>).
        </p>
        <p>Oyun ilerlemeniz ve ayarlarınız cihazınızda saklanır:</p>
        <ul>
          <li>
            <strong>Oyun kayıtları:</strong> altın, envanter, bölüm ilerlemesi, silah ve büyü seviyeleri ile görev
            durumu. Birden fazla kayıt yuvası kullanılabilir.
          </li>
          <li>
            <strong>Ayarlar:</strong> ses, müzik, efekt, ekran sarsıntısı, titreşim, sol el düzeni, kontrol boyutu
            ve saydamlığı, dil tercihi.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "izinler",
    title: "İzinler",
    content: (
      <>
        <ul>
          <li>
            <strong>Titreşim (VIBRATE):</strong> hasar aldığınızda kısa bir titreşim verir. Ayarlar bölümünden
            kapatabilirsiniz.
          </li>
          <li>
            <strong>İnternet ve ağ durumu (INTERNET, ACCESS_NETWORK_STATE):</strong> reklamları yüklemek için
            kullanılır. Oyun internet olmadan da oynanır; o zaman reklam gösterilmez.
          </li>
          <li>
            <strong>Reklam kimliği (AD_ID):</strong> Google AdMob’un reklam göstermesi ve ölçmesi için kullanılır.
          </li>
          <li>
            <strong>Reklam yazılımının eklediği diğer izinler</strong> (temel telefon durumu, cihazı uyanık tutma,
            ön plan hizmeti): Google’ın reklam yazılımının çalışması içindir.
          </li>
        </ul>
        <p>Uygulama konum, kamera, mikrofon, kişiler veya depolama izni istemez.</p>
      </>
    ),
  },
  {
    id: "reklam-ve-analitik",
    title: "Reklam ve analitik",
    content: (
      <>
        <p>
          Uygulama, her üç bölümde bir, bölümler arasında tam ekran reklam gösterir. Reklamlar Google AdMob
          tarafından sunulur. Google bu amaçla şu verileri toplayabilir ve işleyebilir:
        </p>
        <ul>
          <li>IP adresi (yaklaşık konumu tahmin etmek için de kullanılabilir),</li>
          <li>reklam kimliği ve benzeri cihaz tanımlayıcıları,</li>
          <li>uygulama ve reklam etkileşimleri (örneğin reklamın görüntülenmesi veya tıklanması),</li>
          <li>tanılama bilgileri (örneğin çökme kayıtları ve performans verileri).</li>
        </ul>
        <p>
          Bu veriler reklam göstermek, reklam performansını ölçmek ve dolandırıcılığı önlemek için kullanılır.
          Ayrıntılar:{" "}
          <a href="https://policies.google.com/technologies/partner-sites">
            Google, hizmetlerini kullanan uygulamalardan gelen verileri nasıl kullanır
          </a>{" "}
          ve <a href="https://policies.google.com/privacy">Google Gizlilik Politikası</a>.
        </p>
        <p>
          <strong>Seçimleriniz:</strong> Avrupa Ekonomik Alanı ve Birleşik Krallık’taki kullanıcılardan reklamlar
          için onay istenir. Bu seçimi oyun içinde Ayarlar &gt; Hakkında &gt; Gizlilik seçenekleri düğmesinden
          değiştirebilirsiniz. Ayrıca cihazınızın Google ayarlarından reklam kimliğinizi sıfırlayabilir veya
          silebilirsiniz.
        </p>
        <p>Geliştirici uygulamaya ayrı bir analitik veya çökme raporlama hizmeti eklememiştir.</p>
      </>
    ),
  },
  {
    id: "satin-almalar",
    title: "Satın almalar",
    content: <p>Uygulama içi satın alma yoktur. Oyun içindeki altın ve ödüller oyun içinde kazanılır.</p>,
  },
  {
    id: "ucuncu-taraflar",
    title: "Üçüncü taraflar",
    content: (
      <p>
        Uygulamadaki tek üçüncü taraf veri toplayan hizmet Google AdMob’dur (Google LLC). Oyun kayıtlarınız ve
        ayarlarınız bu hizmetle paylaşılmaz.
      </p>
    ),
  },
  {
    id: "cocuklarin-gizliligi",
    title: "Çocukların gizliliği",
    content: (
      <p>
        Uygulamanın hedef kitlesi 9 yaş ve üzerini, dolayısıyla çocukları da içerir. Uygulamada kullanılan Google
        AdMob, yukarıda açıklanan reklam verilerini işleyebilir. Çocuğunuzun verilerinin işlenmesiyle ilgili bir
        sorunuz veya talebiniz varsa{" "}
        <a href="#iletisim">İletişim</a> bölümündeki adresten bize ulaşın.
      </p>
    ),
  },
  {
    id: "veri-saklama-ve-silme",
    title: "Veri saklama ve silme",
    content: (
      <>
        <p>Oyun verileri cihazınızda tutulur. Kayıtlarınızı uygulama içinden silebilirsiniz.</p>
        <p>
          Cihazınızda Android yedeklemesi açıksa, oyun kayıtlarınız ve ayarlarınız Android’in kendi yedekleme hizmeti
          aracılığıyla kendi Google hesabınızdaki yedeğe dahil edilebilir. Bu yedek Google tarafından sizin
          hesabınızda saklanır; geliştirici bu verilere erişemez. Yedeklemeyi cihazınızın Ayarlar bölümünden
          kapatabilirsiniz.
        </p>
        <p>
          Uygulamayı kaldırırken Android’in sunduğu “verileri koru” seçeneğini işaretlerseniz kayıtlarınız cihazda
          kalır ve uygulamayı yeniden yüklediğinizde geri gelir. Bu seçeneği işaretlemezseniz uygulama verileri
          kaldırma sırasında silinir.
        </p>
      </>
    ),
  },
  {
    id: "guvenlik",
    title: "Güvenlik",
    content: (
      <p>
        Oyun kayıtlarınız cihazınızdan geliştiriciye gönderilmez. Reklam verileri Google’a şifreli bağlantı
        üzerinden iletilir. Verilerinizi korumak için cihazınızın kilit ve güvenlik ayarlarını kullanmanızı
        öneririz.
      </p>
    ),
  },
  {
    id: "degisiklikler",
    title: "Değişiklikler",
    content: (
      <p>
        Bu politika güncellenirse yeni sürüm bu sayfada yayınlanır ve yukarıdaki yürürlük tarihi değiştirilir.
      </p>
    ),
  },
  {
    id: "iletisim",
    title: "İletişim",
    content: (
      <p>
        Bu politika hakkında sorularınız için: <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <article className="policy">
      <div className="container policy-layout">
        <aside className="policy-toc" aria-labelledby="policy-toc-title">
          <p className="eyebrow" id="policy-toc-title">
            İçindekiler
          </p>
          <ol>
            {policySections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.title}</a>
              </li>
            ))}
          </ol>
        </aside>

        <div className="policy-card">
          <header className="policy-head">
            <p className="eyebrow">Yasal bilgilendirme</p>
            <h1 className="gold-text">Gizlilik Politikası</h1>
            <dl className="policy-meta">
              <div>
                <dt>Uygulama</dt>
                <dd>{siteName}</dd>
              </div>
              <div>
                <dt>Paket adı</dt>
                <dd>{packageName}</dd>
              </div>
              <div>
                <dt>Geliştirici</dt>
                <dd>{developerName}</dd>
              </div>
              <div>
                <dt>Yürürlük tarihi</dt>
                <dd>10 Aralık 2026</dd>
              </div>
            </dl>
          </header>

          {policySections.map((section) => (
            <section key={section.id} id={section.id} className="policy-section" aria-labelledby={`${section.id}-title`}>
              <h2 id={`${section.id}-title`}>{section.title}</h2>
              {section.content}
            </section>
          ))}

          <p className="policy-updated">Son güncelleme: 10 Aralık 2026</p>
        </div>
      </div>
    </article>
  );
}
