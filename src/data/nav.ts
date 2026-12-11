// The header's menus, in one place. Each page gets one short line here (ours, Dec 2026, 30 characters or fewer so
// every row is one line and rows line up across columns), written for the menu; the
// longer Related descriptions (src/data/related.ts) stay on the cards. The Product groups follow the four
// propositions loosely (our grouping). Unbuilt pages (Examples, Documentation, Changelog) aren't listed.
import type { icons } from "../components/twin/icons";

type Icon = keyof typeof icons;
// `more`: a fuller line for menus that show their pages as tiles (Solutions, Learn), from each page's own hero.
export interface NavItem { title: string; text: string; href: string; icon: Icon; more?: string }
export interface NavGroup { label: string; items: NavItem[] }
export interface NavMenu { id: string; label: string; groups: NavGroup[]; spotlight?: "download" | "repo" | "cohort" | "pricing" }

const i = (title: string, text: string, href: string, icon: Icon, more?: string): NavItem => ({ title, text, href, icon, more });

export const menus: NavMenu[] = [
  {
    id: "product",
    label: "Product",
    spotlight: "download",
    groups: [
      { label: "Work with agents", items: [
        i("AI agents", "Agents of your own", "/product/agents", "at"),
        i("Agent management", "Track your agents' work", "/product/agent-management", "activity"),
        i("AI chief of staff", "Priorities and commitments", "/product/chief-of-staff", "pin"),
        i("Skills", "Extend what agents can do", "/product/skills", "skill"),
      ] },
      { label: "Organise work", items: [
        i("Work management", "Tasks for people and agents", "/product/work-management", "task"),
        i("Loops", "Automate recurring work", "/product/loops", "loop"),
        i("Artifacts", "Docs and working surfaces", "/product/artifacts", "doc"),
      ] },
      { label: "Work together", items: [
        i("Multiplayer", "People and agents, together", "/product/multiplayer", "people"),
        i("Shared context", "Knowledge to build on", "/product/shared-context", "note"),
        i("Identity and permissions", "Decide who can access what", "/product/identity-and-permissions", "key"),
      ] },
      { label: "Build your own", items: [
        i("Malleable software", "Software that fits your work", "/product/malleable-software", "sliders"),
        i("Custom apps", "Apps for your own processes", "/product/custom-apps", "apps"),
        i("Integrations", "Models, tools and services", "/product/integrations", "globe"),
      ] },
    ],
  },
  {
    id: "solutions",
    label: "Solutions",
    spotlight: "pricing",
    groups: [
      { label: "Who it's for", items: [
        i("Individuals", "Your own agents, all your work", "/solutions/individuals", "home", "Work on projects, explore ideas and delegate tasks to your agents. Keep track of what they're doing and build the tools you need along the way."),
        i("Teams", "Everyone with their own agents", "/solutions/teams", "people", "Work together with your own AI agents, share knowledge and coordinate the work you're doing. Automate recurring processes and build the software your team needs."),
      ] },
    ],
  },
  {
    id: "infrastructure",
    label: "Infrastructure",
    spotlight: "repo",
    groups: [
      { label: "Foundation", items: [i("Infrastructure", "NStack, the foundation", "/infrastructure", "scope")] },
      { label: "Principles", items: [
        i("Privacy", "How information is handled", "/infrastructure/privacy", "key"),
        i("Data ownership", "Keep control of your data", "/infrastructure/data-ownership", "folder"),
        i("Independence", "Change agents, models, hosting", "/infrastructure/independence", "refresh"),
        i("Self-hosting", "Run NStack where you choose", "/infrastructure/self-hosting", "board"),
        i("Open source", "The code behind Ambulando", "/infrastructure/open-source", "code"),
      ] },
    ],
  },
  {
    id: "learn",
    label: "Learn",
    spotlight: "cohort",
    groups: [
      { label: "Learn", items: [
        i("Getting started", "Set up your first agent", "/learn/getting-started", "home", "Set up your first agent, bring something you're working on into Ambulando and learn how to delegate and organise work."),
        i("Ways of working", "How to work with agents", "/learn/ways-of-working", "compose", "Practical approaches to organising work, delegating to agents and deciding where to direct your attention."),
        i("Workshops", "Our four-week live course", "/learn/workshops", "people", "Learn how to delegate work to AI agents, develop effective working practices and collaborate with other people and their agents."),
      ] },
    ],
  },
];

export const pricingLink = { label: "Pricing", href: "/pricing" };
