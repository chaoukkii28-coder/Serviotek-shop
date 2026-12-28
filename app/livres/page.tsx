import type { Metadata } from "next";
import Image from "next/image";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Livres de survie et de préparation",
  description:
    "Le Guide de la Reconstruction et Le Mémo de la Reconstruction : coupure de courant, inondation, eau coupée, alerte. Les gestes essentiels pour protéger votre famille. Une idée de cadeau utile pour Noël.",
  alternates: { canonical: `${SITE_URL}/livres` },
};

const AUTEUR_URL = "https://www.amazon.fr/Chaouki/e/B0HSW64JTL";

type Format = { label: string; prix: string; url: string };
type Livre = {
  titre: string;
  sousTitre: string;
  image: string;
  texte: string[];
  formats: Format[];
};

const LIVRES: Livre[] = [
  {
    titre: "Le Guide de la Reconstruction",
    sousTitre: "Tout savoir pour survivre et repartir de zéro",
    image: "/images/livre/guide-reconstruction.jpg",
    texte: [
      "Le livre complet pour savoir quoi faire quand tout s'arrête : coupure de courant, inondation, eau coupée, alerte, évacuation.",
      "Eau, nourriture, abri, premiers secours, énergie, outils : des gestes clairs, pensés pour être vraiment utilisés, pas seulement lus.",
    ],
    formats: [
      { label: "Kindle", prix: "9,99 €", url: "https://www.amazon.fr/dp/B0HNTSNJW1" },
      { label: "Broché", prix: "24,90 €", url: "https://www.amazon.fr/dp/B0HSWQH7CM" },
      { label: "Relié", prix: "34,90 €", url: "https://www.amazon.fr/dp/B0HSVWPYCR" },
    ],
  },
  {
    titre: "Le Mémo de la Reconstruction",
    sousTitre: "L'essentiel pour les 72 premières heures",
    image: "/images/livre/memo-reconstruction.jpg",
    texte: [
      "La version poche, à garder dans un sac d'évacuation, une boîte à gants ou un tiroir de cuisine.",
      "Les 72 premières heures d'une crise sont décisives : ce mémo rassemble l'essentiel, à lire en quelques minutes.",
    ],
    formats: [
      { label: "Kindle", prix: "2,99 €", url: "https://www.amazon.fr/dp/B0HC4R1HQ3" },
      { label: "Broché", prix: "10,90 €", url: "https://www.amazon.fr/dp/B0HSVYCW2M" },
    ],
  },
];

type Edition = { langue: string; titre: string; image: string; liens: Format[] };

const EDITIONS: Edition[] = [
  {
    langue: "English",
    titre: "The Guide to Rebuilding",
    image: "/images/livre/guide-en.jpg",
    liens: [
      { label: "Broché", prix: "19,99 $", url: "https://www.amazon.com/dp/B0HWTJPL6P" },
      { label: "Kindle", prix: "6,99 $", url: "https://www.amazon.com/dp/B0HWTYJ6F6" },
      { label: "Amazon.co.uk", prix: "15,99 £", url: "https://www.amazon.co.uk/s?k=The+Guide+to+Rebuilding+Chaouki&i=stripbooks" },
    ],
  },
  {
    langue: "العربية",
    titre: "دليل إعادة البناء",
    image: "/images/livre/guide-ar.jpg",
    liens: [
      { label: "Kindle", prix: "4,99 $", url: "https://www.amazon.com/dp/B0HWWBJ32X" },
    ],
  },
  {
    langue: "中文",
    titre: "重建指南",
    image: "/images/livre/guide-zh.jpg",
    liens: [
      { label: "Kindle", prix: "4,99 $", url: "https://www.amazon.com/s?k=%E9%87%8D%E5%BB%BA%E6%8C%87%E5%8D%97+Chaouki&i=digital-text" },
    ],
  },
  {
    langue: "Español",
    titre: "La Guía de la Reconstrucción",
    image: "/images/livre/guide-es.jpg",
    liens: [
      { label: "Broché", prix: "19,99 $", url: "https://www.amazon.com/dp/B0HX1CVGRL" },
      { label: "Kindle", prix: "6,99 $", url: "https://www.amazon.com/dp/B0HX1C3CB8" },
    ],
  },
  {
    langue: "Deutsch",
    titre: "Der Leitfaden für den Wiederaufbau",
    image: "/images/livre/guide-de.jpg",
    liens: [
      { label: "Broché", prix: "19,99 $", url: "https://www.amazon.com/dp/B0HX1BC8GY" },
      { label: "Kindle", prix: "6,99 $", url: "https://www.amazon.com/dp/B0HTKCQ9DK" },
    ],
  },
  {
    langue: "Italiano",
    titre: "La Guida alla Ricostruzione",
    image: "/images/livre/guide-it.jpg",
    liens: [
      { label: "Kindle", prix: "6,99 $", url: "https://www.amazon.com/dp/B0HTK7JVKG" },
    ],
  },
];

const BIENTOT = ["Português", "हिन्दी"];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": LIVRES.map((l) => ({
    "@type": "Book",
    name: l.titre,
    alternativeHeadline: l.sousTitre,
    inLanguage: "fr",
    image: `${SITE_URL}${l.image}`,
    author: { "@type": "Person", name: "Chaouki", url: AUTEUR_URL },
    publisher: { "@type": "Organization", name: "Éditions Serviotek" },
    offers: l.formats.map((f) => ({
      "@type": "Offer",
      price: f.prix.replace(/[^\d,]/g, "").replace(",", "."),
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
      url: f.url,
      seller: { "@type": "Organization", name: "Amazon" },
    })),
  })),
};

export default function LivresPage() {
  return (
    <div className="min-h-screen bg-fond px-[clamp(12px,2.5vw,22px)] py-3.5">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto flex max-w-[1400px] flex-col gap-3.5">
        <div className="rounded bg-white p-[clamp(24px,4vw,48px)]">
          <p className="mb-3 font-mono text-[11.5px] tracking-[0.1em] text-violet">
            ÉDITIONS SERVIOTEK
          </p>
          <h1
            className="mb-4 font-bold leading-[1.05] tracking-[-0.03em]"
            style={{ fontSize: "clamp(28px, 4vw, 42px)" }}
          >
            Livres de survie et de préparation
          </h1>
          <p className="max-w-[70ch] text-base leading-[1.6] text-grisTexte">
            Chaque famille devrait savoir quoi faire quand tout s&apos;arrête. Nos livres sont
            vendus et expédiés par Amazon. Une idée de cadeau utile pour Noël.
          </p>
        </div>

        <section className="flex flex-col gap-3 rounded bg-encre p-[clamp(12px,2.5vw,24px)] text-creme">
          <p className="font-mono text-[11.5px] tracking-[0.1em] text-clairMuted">
            EN VIDÉO · 40 SECONDES
          </p>
          <video
            className="mx-auto aspect-[9/16] w-full max-w-[360px] rounded-[3px] bg-black"
            src="/videos/guide-reconstruction.mp4"
            poster="/videos/guide-reconstruction-affiche.jpg"
            controls
            playsInline
            preload="none"
          >
            Votre navigateur ne peut pas lire cette vidéo.
          </video>
        </section>

        {LIVRES.map((l) => (
          <section
            key={l.titre}
            className="flex flex-wrap items-center gap-[clamp(16px,3vw,32px)] rounded bg-encre p-[clamp(16px,3vw,28px)] text-creme"
          >
            <a
              href={l.formats[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block aspect-[2/3] w-[clamp(120px,20vw,200px)] shrink-0 overflow-hidden rounded-[3px]"
            >
              <Image
                src={l.image}
                alt={`Couverture du livre ${l.titre}`}
                fill
                sizes="200px"
                className="object-cover"
              />
            </a>
            <div className="flex min-w-[240px] flex-1 flex-col gap-3">
              <h2
                className="text-balance font-bold leading-[1.05] tracking-[-0.035em]"
                style={{ fontSize: "clamp(24px, 3vw, 34px)" }}
              >
                {l.titre}
              </h2>
              <p className="font-mono text-[12px] tracking-[0.06em] text-clairMuted">
                {l.sousTitre.toUpperCase()}
              </p>
              {l.texte.map((t) => (
                <p key={t} className="max-w-[60ch] text-[14.5px] leading-normal text-clairMuted">
                  {t}
                </p>
              ))}
              <div className="flex flex-wrap gap-2.5">
                {l.formats.map((f) => (
                  <a
                    key={f.label}
                    href={f.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded bg-vert px-4 py-2.5 text-[14px] font-bold text-white hover:opacity-90"
                  >
                    {f.label} · <span className="font-mono">{f.prix}</span>
                  </a>
                ))}
              </div>
            </div>
          </section>
        ))}

        <section className="flex flex-col gap-3 rounded bg-white p-[clamp(16px,3vw,28px)]">
          <p className="font-mono text-[11.5px] tracking-[0.1em] text-violet">
            DANS LE MONDE ENTIER
          </p>
          <h2
            className="font-bold leading-[1.05] tracking-[-0.03em]"
            style={{ fontSize: "clamp(22px, 3vw, 30px)" }}
          >
            Le Guide dans d&apos;autres langues
          </h2>
          <div className="grid gap-3 [grid-template-columns:repeat(auto-fill,minmax(320px,1fr))]">
            {EDITIONS.map((e) => (
              <div key={e.langue} className="flex gap-3 rounded border border-bordureSep p-3">
                <a
                  href={e.liens[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block aspect-[2/3] w-[80px] shrink-0 overflow-hidden rounded-[3px]"
                >
                  <Image src={e.image} alt={`Couverture : ${e.titre}`} fill sizes="80px" className="object-cover" />
                </a>
                <div className="flex flex-col gap-2">
                  <p className="font-mono text-[11px] tracking-[0.08em] text-grisTexte">{e.langue}</p>
                  <p className="font-bold leading-tight text-encre">{e.titre}</p>
                  <div className="flex flex-wrap gap-2">
                    {e.liens.map((f) => (
                      <a
                        key={f.label}
                        href={f.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="whitespace-nowrap rounded bg-vert px-3 py-1.5 text-[13px] font-bold text-white hover:opacity-90"
                      >
                        {f.label} · <span className="font-mono">{f.prix}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-[14px] text-grisTexte">
            Bientôt : {BIENTOT.join(" · ")}
          </p>
        </section>

        <p className="px-1 font-mono text-[11px] text-grisTexte">
          Vendus et expédiés par Amazon ·{" "}
          <a href={AUTEUR_URL} target="_blank" rel="noopener noreferrer" className="underline">
            Page auteur
          </a>
        </p>
      </div>
    </div>
  );
}
