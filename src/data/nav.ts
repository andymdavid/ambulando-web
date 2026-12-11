// The header's menus, in one place. Each page gets one short line here (ours, Dec 2026), written for the menu; the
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
        i("AI agents", "Your own agents, alone or with others", "/product/agents", "at"),
        i("Agent management", "See what your agents are doing", "/product/agent-management", "activity"),
        i("AI chief of staff", "Keep priorities and commitments", "/product/chief-of-staff", "pin"),
        i("Skills", "Extend what your agents can do", "/product/skills", "skill"),
      ] },
      { label: "Organise work", items: [
        i("Work management", "Tasks and projects, people and agents", "/product/work-management", "task"),
        i("Loops", "Automate recurring work", "/product/loops", "loop"),
        i("Artifacts", "Docs, whiteboards and working surfaces", "/product/artifacts", "doc"),
      ] },
      { label: "Work together", items: [
        i("Multiplayer", "People and their agents, together", "/product/multiplayer", "people"),
        i("Shared context", "Knowledge everyone can build on", "/product/shared-context", "note"),
        i("Identity and permissions", "Decide who can access what", "/product/identity-and-permissions", "key"),
      ] },
      { label: "Build your own", items: [
        i("Malleable software", "Software that adapts to your work", "/product/malleable-software", "sliders"),
        i("Custom apps", "Apps around your own processes", "/product/custom-apps", "apps"),
        i("Integrations", "Agents, models, tools and services", "/product/integrations", "globe"),
      ] },
    ],
  },
  {
    id: "solutions",
    label: "Solutions",
    spotlight: "pricing",
    groups: [
      { label: "Who it's for", items: [
        i("Individuals", "Your own agents, across all your work", "/solutions/individuals", "home", "Work on projects, explore ideas and delegate tasks to your agents. Keep track of what they're doing and build the tools you need along the way."),
        i("Teams", "Everyone with their own agents, working together", "/solutions/teams", "people", "Work together with your own AI agents, share knowledge and coordinate the work you're doing. Automate recurring processes and build the software your team needs."),
      ] },
    ],
  },
  {
    id: "infrastructure",
    label: "Infrastructure",
    spotlight: "repo",
    groups: [
      { label: "Foundation", items: [i("Infrastructure", "NStack, the foundation underneath", "/infrastructure", "scope")] },
      { label: "Principles", items: [
        i("Privacy", "How your information is handled", "/infrastructure/privacy", "key"),
        i("Data ownership", "Keep control of your data", "/infrastructure/data-ownership", "folder"),
        i("Independence", "Change agents, models or hosting", "/infrastructure/independence", "refresh"),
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
        i("Ways of working", "Approaches to working with agents", "/learn/ways-of-working", "compose", "Practical approaches to organising work, delegating to agents and deciding where to direct your attention."),
        i("Workshops", "Our four-week live course", "/learn/workshops", "people", "Learn how to delegate work to AI agents, develop effective working practices and collaborate with other people and their agents."),
      ] },
    ],
  },
];

export const pricingLink = { label: "Pricing", href: "/pricing" };
