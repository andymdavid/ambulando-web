// One description per page for the Related cards, so a destination reads the same wherever it's linked from.
// The title and description read as one line of text, so balance them together: title + description 75–85
// characters, so a row of cards wraps to the same number of lines. Pages pick their four by path:
// `items={relatedCards(["/product/agents", …])}`.
const cards: Record<string, { title: string; text: string }> = {
  "/product/agents": { title: "AI agents", text: "Work with your own agents, on your own or alongside other people." },
  "/product/agent-management": { title: "Agent management", text: "Keep track of your agents, their work and what needs your attention." },
  "/product/chief-of-staff": { title: "AI chief of staff", text: "Work with an agent that helps you manage priorities and commitments." },
  "/product/work-management": { title: "Work management", text: "Organise tasks, projects and owners across people and agents." },
  "/product/multiplayer": { title: "Multiplayer", text: "Work alongside other people and their agents in shared conversations." },
  "/product/shared-context": { title: "Shared context", text: "Build up knowledge that people and agents can work from and add to." },
  "/product/identity-and-permissions": { title: "Identity and permissions", text: "Define what people and agents can access in your workspace." },
  "/product/loops": { title: "Loops", text: "Develop repeatable workflows with your agents to automate recurring work." },
  "/product/malleable-software": { title: "Malleable software", text: "Create software and interfaces that adapt to the way you work." },
  "/product/artifacts": { title: "Artifacts", text: "Develop documents, whiteboards and other working surfaces with your agents." },
  "/product/custom-apps": { title: "Custom apps", text: "Build software around the processes and information your work depends on." },
  "/product/integrations": { title: "Integrations", text: "Work with different agents, models, tools and outside services." },
  "/product/skills": { title: "Skills", text: "Extend what your agents can do and shape how they approach your work." },
  "/infrastructure": { title: "Infrastructure", text: "Explore the NStack foundation behind your apps, agents and data." },
  "/infrastructure/privacy": { title: "Privacy", text: "Understand how your information is stored, accessed and processed with AI." },
  "/infrastructure/data-ownership": { title: "Data ownership", text: "Retain control over the data and knowledge your work builds up." },
  "/infrastructure/independence": { title: "Independence", text: "Keep the freedom to change your agents, models and infrastructure." },
  "/infrastructure/self-hosting": { title: "Self-hosting", text: "Run NStack on infrastructure you control, wherever you choose." },
  "/infrastructure/open-source": { title: "Open source", text: "Explore the open-source infrastructure and apps behind Ambulando." },
  "/solutions/teams": { title: "Teams", text: "See how teams work together in Ambulando, each person with their own agents." },
  "/learn/ways-of-working": { title: "Ways of working", text: "Explore different approaches to working effectively with agents." },
};

export const relatedCards = (paths: string[]) =>
  paths.map((href) => {
    const c = cards[href];
    if (!c) throw new Error(`No Related card for ${href}; add it to src/data/related.ts`);
    return { ...c, href };
  });
