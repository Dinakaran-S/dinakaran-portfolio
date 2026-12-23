import { GOATCOUNTER_CODE } from "./config";

// Loads the visitor counter. It uses no cookies and ignores localhost.
export function startTracking() {
  if (!GOATCOUNTER_CODE) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = "/count.js"; // our own copy, so no outside code runs on this site
  script.dataset.goatcounter = `https://${GOATCOUNTER_CODE}.goatcounter.com/count`;
  document.head.append(script);
}

// Counts a click, for example track("run", "Fog Mode")
export function track(action, name) {
  window.goatcounter?.count?.({
    path: `${action}: ${name}`,
    title: `${action}: ${name}`,
    event: true,
  });
}
