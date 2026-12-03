import { getEntry } from "astro:content";

interface SiteLinks {
  github?: string | null;
  linkedin?: string | null;
  email?: string;
}

const social: SiteLinks = {};

export const SITE = {
  name: "Felipe Pierotti",
  description:
    "Meu blog e caderno de notas sobre tecnologia, leituras e o que aprendo pelo caminho.",
  navigation: [
    { label: "Blog", href: "/blog" },
    { label: "About", href: "/about" },
  ],
  rss: "/rss.xml",
  social,
} as const;

export function socialLinks({ github, linkedin, email }: SiteLinks = {}) {
  const address = email || SITE.social.email;
  return [
    { label: "GitHub", href: github || SITE.social.github },
    { label: "LinkedIn", href: linkedin || SITE.social.linkedin },
    { label: "E-mail", href: address ? `mailto:${address}` : undefined },
  ].flatMap(({ label, href }) => (href ? [{ label, href }] : []));
}

export async function siteSocialLinks() {
  const about = await getEntry("about", "about");
  return socialLinks(about?.data.contact);
}
