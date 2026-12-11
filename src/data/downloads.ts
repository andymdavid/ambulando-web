// Download: the desktop apps, in one place, so links and requirements can be filled in as they're confirmed without
// touching the page. Desktop only at launch (macOS and Linux); no Windows or mobile downloads.
// - `href` is null until there's a real download: the button then points at its own card rather than an invented URL.
// - macOS requirements follow the lab app (AmbulandoMac target: macOS 15+, universal build for arm64 and x86_64,
//   Dec 2026); confirm they hold for the launch build. Linux has none yet: the card says they're to follow.
export interface Platform {
  id: "mac" | "linux";
  name: string;
  cta: string;
  href: string | null;
  requirements: string[];
}

export const platforms: Platform[] = [
  {
    id: "mac",
    name: "macOS",
    cta: "Download for Mac",
    href: null,
    requirements: ["macOS 15 Sequoia or later", "Apple silicon and Intel"],
  },
  {
    id: "linux",
    name: "Linux",
    cta: "Download for Linux",
    href: null,
    requirements: [],
  },
];
