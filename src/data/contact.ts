// Contact: the address and where the form posts, in one place.
// - `email`: PLACEHOLDER. Andy chose an Ambulando address (Dec 2026) but the exact one isn't confirmed or known to be
//   receiving mail. Confirm before publishing.
// - `endpoint`: null until a form service or endpoint is chosen. The form POSTs JSON ({ name, email, topic, message })
//   and treats any 2xx as sent. While it's null, a valid submission shows the "can't send yet" state with the email.
export const contact = {
  email: "hello@ambulando.io",
  endpoint: null as string | null,
  topics: [
    "Product support",
    "Billing and subscriptions",
    "Working with your team",
    "Product feedback",
    "General enquiries",
  ],
};
