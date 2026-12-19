import Image from "next/image";
import Link from "next/link";
import { portrait, portraitUrl } from "@/lib/press";
import s from "./Press.module.css";

type Props = {
  speaker?: boolean;
  lead: string;
};

export function PressHero({ speaker = false, lead }: Props) {
  const label = speaker ? "Speaker profile" : "Media kit";
  const path = speaker ? "/speaker/" : "/media-kit/";
  const url = "https://hamitahm.com" + path;
  const person = { "@id": "https://hamitahm.com/#hami-tahm" };
  const data = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": url + "#webpage",
    url,
    name: "Hami Tahm " + label,
    description: lead,
    inLanguage: "en-CA",
    isPartOf: { "@id": "https://hamitahm.com/#website" },
    about: person,
    mainEntity: person,
    primaryImageOfPage: {
      "@type": "ImageObject",
      contentUrl: portraitUrl,
      url: portraitUrl,
      width: portrait.width,
      height: portrait.height,
      caption: portrait.alt,
      about: person,
    },
  };
  return (
    <header className={s.hero}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      <div>
        <div className={s.kicker}>{label}</div>
        <h1>Hami Tahm</h1>
        <p className={s.lead}>{lead}</p>
        <div className={s.actions}>
          <a className="btn btn-primary" href={speaker ? "mailto:hami@hamitahm.com?subject=Speaking%20invitation" : "mailto:hami@hamitahm.com?subject=Interview%20request"}>
            {speaker ? "Invite Hami to speak" : "Request an interview"} <span aria-hidden="true">↗</span>
          </a>
          <Link className={s.link} href={speaker ? "/media-kit/" : "/speaker/"}>
            {speaker ? "Media kit" : "Speaker profile"} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
      <figure>
        <Image {...portrait} priority unoptimized className={s.photo} />
        <figcaption>Hami Tahm · Toronto, Canada</figcaption>
      </figure>
    </header>
  );
}
