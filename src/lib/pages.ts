export type SitePage = {
  slug: string;
  href: string;
  label: string;
  external?: boolean;
};

export const sitePages: SitePage[] = [
  { slug: "home", href: "/", label: "Home" },
  { slug: "about", href: "/about", label: "About" },
  { slug: "project", href: "/project", label: "Projects" },
  { slug: "blog", href: "https://blog.yizhe.dev/", label: "Blog", external: true },
];

export function projectsHref(tech: string) {
  return `/project?tech=${encodeURIComponent(tech)}`;
}
