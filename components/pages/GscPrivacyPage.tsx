import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import PageHead from "@/components/PageHead";
import { C } from "@/components/Lang";
import { gscPrivacy, gscPrivacySections } from "@/lib/gscPrivacy";
import { localeHref, type Lang } from "@/lib/i18n";

export default function GscPrivacyPage({ lang }: { lang: Lang }) {
  return (
    <main>
      <SiteNav lang={lang} />

      <PageHead
        lang={lang}
        variant="works"
        eyebrow="CLAUDE CODE GSC"
        lines={[{ text: "PRIVACY" }, { text: "POLICY.", faint: true }]}
        lede={<C lang={lang} value={gscPrivacy.lede} />}
        meta={
          <>
            <C lang={lang} value={gscPrivacy.updatedLabel} />
            <br />
            <time dateTime={gscPrivacy.updated}>{gscPrivacy.updated}</time>
          </>
        }
      />

      <div className="policy">
        {gscPrivacySections.map((section) => (
          <section key={section.title.en}>
            <h2>
              <C lang={lang} value={section.title} />
            </h2>
            <div>
              {section.body.map((paragraph) => (
                <p key={paragraph.en}>
                  <C lang={lang} value={paragraph} />
                </p>
              ))}
            </div>
          </section>
        ))}
        <section>
          <h2>
            <C lang={lang} value={gscPrivacy.contactLabel} />
          </h2>
          <div>
            <p>
              <Link href={localeHref(lang, "/contact")}>byakko-engineer.com{localeHref(lang, "/contact")}</Link>
            </p>
          </div>
        </section>
      </div>

      <SiteFooter lang={lang} />
    </main>
  );
}
