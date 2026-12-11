// Contact: the address and where the form posts, in one place.
// - `email`: from Andy's layout revision (Dec 2026), for general enquiries. Confirm it receives mail before publishing.
//   There's no confirmed support address, so product support points to the form.
// - `endpoint`: null until a form service or endpoint is chosen. The form POSTs JSON ({ name, email, company, topic, message })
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
