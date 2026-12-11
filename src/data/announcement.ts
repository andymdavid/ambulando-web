// The announcement strip above the homepage's nav. One message at a time; `id` changes with the message, so a new one
// shows again for people who dismissed the last. Set `show` to false to remove it.
// Claims review: "officially launched" is for launch day (the site's pages are still unpublished). "Early adopter
// pricing" is the current pricing (Andy, Dec 2026): the prices in src/data/pricing.ts are the early adopter prices.
export const announcement = {
  show: true,
  id: "launch-2027",
  // One line, all of it the link: "<lead> — <text> →".
  lead: "We've officially launched",
  text: "early adopter pricing is now available",
  href: "/pricing",
};
