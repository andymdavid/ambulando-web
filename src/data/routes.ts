// The minimum viable sitemap. Each route is its own page file so it can be designed on its own; this list
// only records titles, groups and whether a page is published. Unpublished pages render as noindex shells
// and stay out of /sitemap.xml until `published` is set.
export interface Route {
  path: string;
  title: string;
  group: string;
  published: boolean;
}

export const routes: Route[] = [
  { path: "/", title: "Home", group: "Home", published: true },

  { path: "/product/agents", title: "AI agents", group: "Product", published: false },
  { path: "/product/agent-management", title: "Agent management", group: "Product", published: false },
  { path: "/product/chief-of-staff", title: "AI chief of staff", group: "Product", published: false },
  { path: "/product/work-management", title: "Work management", group: "Product", published: false },
  { path: "/product/multiplayer", title: "Multiplayer", group: "Product", published: false },
  { path: "/product/shared-context", title: "Shared context", group: "Product", published: false },
  { path: "/product/identity-and-permissions", title: "Identity and permissions", group: "Product", published: false },
  { path: "/product/workflows", title: "Workflows and automation", group: "Product", published: false },
  { path: "/product/malleable-software", title: "Malleable software", group: "Product", published: false },
  { path: "/product/artifacts", title: "Artifacts", group: "Product", published: false },
  { path: "/product/custom-apps", title: "Custom apps", group: "Product", published: false },
  { path: "/product/skills", title: "Skills", group: "Product", published: false },
  { path: "/product/integrations", title: "Integrations", group: "Product", published: false },

  { path: "/infrastructure", title: "Infrastructure", group: "Infrastructure and principles", published: false },
  { path: "/infrastructure/privacy", title: "Privacy", group: "Infrastructure and principles", published: false },
  { path: "/infrastructure/data-ownership", title: "Data ownership", group: "Infrastructure and principles", published: false },
  { path: "/infrastructure/independence", title: "Independence", group: "Infrastructure and principles", published: false },
  { path: "/infrastructure/self-hosting", title: "Self-hosting", group: "Infrastructure and principles", published: false },
  { path: "/infrastructure/open-source", title: "Open source", group: "Infrastructure and principles", published: false },

  { path: "/solutions/individuals", title: "Individuals", group: "Solutions", published: false },
  { path: "/solutions/independent-consultants", title: "Independent consultants", group: "Solutions", published: false },
  { path: "/solutions/small-teams", title: "Small teams", group: "Solutions", published: false },
  { path: "/solutions/agencies", title: "Agencies and studios", group: "Solutions", published: false },

  { path: "/learn/workshops", title: "Workshops", group: "Learn", published: false },
  { path: "/learn/getting-started", title: "Getting started", group: "Learn", published: false },
  { path: "/learn/ways-of-working", title: "Ways of working", group: "Learn", published: false },
  { path: "/learn/examples", title: "Examples", group: "Learn", published: false },
  { path: "/learn/documentation", title: "Documentation", group: "Learn", published: false },
  { path: "/learn/changelog", title: "Changelog", group: "Learn", published: false },

  { path: "/pricing", title: "Pricing", group: "Supporting pages", published: false },
  { path: "/download", title: "Download", group: "Supporting pages", published: false },
  { path: "/contact", title: "Contact and support", group: "Supporting pages", published: false },
  { path: "/privacy-policy", title: "Privacy policy", group: "Supporting pages", published: false },
  { path: "/terms", title: "Terms of service", group: "Supporting pages", published: false },
];

export const route = (path: string): Route => {
  const r = routes.find((r) => r.path === path);
  if (!r) throw new Error(`No route registered for ${path}`);
  return r;
};
