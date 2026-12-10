import Link from "next/link";

import { SectionHeading } from "@/components/section-heading";
import { contactEmail, privacyPath, storeCopy, storeLabel, storeUrl } from "@/lib/content";

export function StoreCta() {
  return (
    <section id="yayin" className="section" aria-labelledby="yayin-title">
      <div className="container">
        <SectionHeading id="yayin-title" number="06" eyebrow="Yayın" title={storeCopy.title} />

        <div className="store-panel">
          <p className="store-text">{storeCopy.body}</p>
          <div className="store-actions">
            <a className="btn btn-primary" href={storeUrl} target="_blank" rel="noopener noreferrer">
              {storeLabel}
            </a>
            <a className="btn btn-quiet" href={`mailto:${contactEmail}`}>
              E-posta gönder
            </a>
            <Link className="btn btn-quiet" href={privacyPath}>
              Gizlilik politikası
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
