import { useState } from "react";
import { ArrowUpRight, LogIn } from "lucide-react";
import { REPO } from "./github";

// Opens GitHub's form with the name, the end date and the permission filled in
const NEW_KEY =
  "https://github.com/settings/personal-access-tokens/new?" +
  new URLSearchParams({
    name: "Portfolio admin",
    description: "Lets the admin page save changes to my portfolio",
    expires_in: "90",
    contents: "write",
  });

function SignIn({ onSignIn, error, busy }) {
  const [key, setKey] = useState("");
  const [remember, setRemember] = useState(false);

  function submit(event) {
    event.preventDefault();
    onSignIn(key.trim(), remember);
  }

  return (
    <main className="admin-sign-in">
      <h1>Admin</h1>
      <p>Only the owner of this site can sign in. GitHub checks the key.</p>

      <form onSubmit={submit}>
        <input type="text" name="username" autoComplete="username" value="portfolio-admin" readOnly hidden />
        <div className="admin-field">
          <label htmlFor="key">Your GitHub key</label>
          <input
            id="key"
            type="password"
            autoComplete="current-password"
            value={key}
            onChange={(event) => setKey(event.target.value)}
            required
          />
        </div>
        <label className="admin-tick">
          <input
            type="checkbox"
            checked={remember}
            onChange={(event) => setRemember(event.target.checked)}
          />
          Stay signed in on this computer. Don't tick this on a shared one.
        </label>
        <button className="primary-button" disabled={busy}>
          <LogIn size={18} /> {busy ? "Checking..." : "Sign in"}
        </button>
        {error && <p role="alert">{error}</p>}
      </form>

      <details>
        <summary>I don't have a key yet</summary>
        <ol>
          <li>
            <a href={NEW_KEY} target="_blank" rel="noreferrer">
              Open GitHub's key form <ArrowUpRight size={16} />
            </a>
          </li>
          <li>
            Under <strong>Repository access</strong>, choose{" "}
            <strong>Only select repositories</strong> and pick <strong>{REPO}</strong>.
          </li>
          <li>
            Under <strong>Permissions</strong>, check that <strong>Contents</strong> says{" "}
            <strong>Read and write</strong>.
          </li>
          <li>
            Press <strong>Generate token</strong>, copy it and paste it above.
          </li>
        </ol>
        <p>Treat it like a password: don't send it to anyone or put it in a file.</p>
      </details>
    </main>
  );
}

export default SignIn;
