import type { Metadata } from "next";

export const portrait = {
  src: "/images/hami-tahm/hami-tahm-portrait.png",
  width: 522,
  height: 495,
  alt: "Hami Tahm, AI visibility consultant in Toronto and founder of HomeCalc.ca",
};

export const portraitUrl = "https://hamitahm.com" + portrait.src;

export function pressMetadata(path: string, title: string, description: string): Metadata {
  const url = "https://hamitahm.com" + path;
  const { width, height, alt } = portrait;
  const images = [{ url: portraitUrl, width, height, alt }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, type: "website", siteName: "Hami Tahm", locale: "en_CA", url, images },
    twitter: { card: "summary", site: "@hamitahm", creator: "@hamitahm", title, description, images },
  };
}

export const shortBio = "Hami Tahm is an independent AI visibility consultant and researcher based in Toronto. He studies how AI search engines recommend businesses and advises companies and agencies across Canada and the United States.";

export const fullBio = "Hami Tahm is a Toronto-based AI visibility consultant, AI search researcher and the founder of HomeCalc.ca, a Canadian mortgage and real estate calculator site. He tests the questions buyers ask in ChatGPT, Google AI Overviews, Gemini and other AI search tools. His audits show businesses and agencies in Canada and the United States which competitors appear, where the answers draw their information from and what to change first. He publishes the questions, data and limitations behind his studies, including results from his own sites.";

export const hostIntro = "Our guest is Hami Tahm, a Toronto-based AI search researcher and consultant serving Canada and the United States. He built HomeCalc.ca and used it to investigate a question many businesses face. When AI links to your website, does it actually recommend you to a buyer?";
