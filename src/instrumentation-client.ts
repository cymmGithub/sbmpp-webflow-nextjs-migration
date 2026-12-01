import { initBotId } from "botid/client/core";

// The contact form's server action POSTs to the page that renders it.
initBotId({
  protect: [{ path: "/kontakt", method: "POST" }],
});
