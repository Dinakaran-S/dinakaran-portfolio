import { useCallback, useEffect, useState } from "react";
import { LogOut, Save } from "lucide-react";
import SectionForm from "./Field";
import SignIn from "./SignIn";
import { findProblems, pathOf, sections, tidy } from "./fields";
import { OWNER, REPO, checkKey, load, save } from "./github";

const KEY = "admin-key";
const paths = sections.map(pathOf);

// Every item in a list gets an id, so React can follow it when you move it.
// The ids are taken off again before saving.
function addIds(value) {
  if (Array.isArray(value)) return value.map(addIds);
  if (value && typeof value === "object") {
    const inner = Object.entries(value).map(([key, one]) => [key, addIds(one)]);
    return { ...Object.fromEntries(inner), id: crypto.randomUUID() };
  }
  return value;
}

const toText = (value) =>
  JSON.stringify(tidy(value), (key, inner) => (key === "id" ? undefined : inner), 2) + "\n";

function renameIn(groups, from, to) {
  return groups.map((group) => ({
    ...group,
    items: group.items.map((skill) => ({
      ...skill,
      usedIn: skill.usedIn.map((name) => (name === from ? to : name)),
    })),
  }));
}

function AdminPage() {
  // The key stays in this tab, or in this browser if you ticked the box
  const [key, setKey] = useState(
    () => sessionStorage.getItem(KEY) ?? localStorage.getItem(KEY) ?? ""
  );
  const [data, setData] = useState(null); // { projects: [...], events: [...], ... }
  const [before, setBefore] = useState(null); // the texts on GitHub, by path
  const [clean, setClean] = useState(null); // how those texts look when we write them
  const [pictures, setPictures] = useState({}); // new pictures, by path
  const [tab, setTab] = useState(sections[0].name);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [problems, setProblems] = useState([]);
  const [saved, setSaved] = useState("");

  const signOut = useCallback(() => {
    sessionStorage.removeItem(KEY);
    localStorage.removeItem(KEY);
    setKey("");
    setData(null);
    setPictures({});
  }, []);

  const open = useCallback(
    async (newKey, remember) => {
      setBusy(true);
      setError("");
      try {
        await checkKey(newKey);
        const { texts } = await load(newKey, paths);
        const values = texts.map((text) => addIds(JSON.parse(text)));
        setBefore(Object.fromEntries(paths.map((path, index) => [path, texts[index]])));
        setClean(Object.fromEntries(paths.map((path, index) => [path, toText(values[index])])));
        setData(Object.fromEntries(sections.map(({ name }, index) => [name, values[index]])));
        if (remember !== undefined) {
          (remember ? localStorage : sessionStorage).setItem(KEY, newKey);
        }
        setKey(newKey);
      } catch (problem) {
        if ([401, 403, 404].includes(problem.status)) signOut();
        setError(problem.message);
      } finally {
        setBusy(false);
      }
    },
    [signOut]
  );

  // Open straight away if you are still signed in
  useEffect(() => {
    const timer = setTimeout(() => key && !data && !error && open(key));
    return () => clearTimeout(timer);
  }, [key, data, error, open]);

  const texts = {};
  if (data) {
    for (const section of sections) {
      const text = toText(data[section.name]);
      if (text !== clean[pathOf(section)]) texts[pathOf(section)] = text;
    }
  }
  const changed = Object.keys(texts).length > 0;

  // The browser warns you before you close the page with unsaved changes
  useEffect(() => {
    if (!changed) return;
    const warn = (event) => event.preventDefault();
    addEventListener("beforeunload", warn);
    return () => removeEventListener("beforeunload", warn);
  }, [changed]);

  if (!data) return <SignIn onSignIn={open} error={error} busy={busy} />;

  const section = sections.find(({ name }) => name === tab);
  const tools = {
    projects: data.projects.map(({ title }) => title).filter(Boolean),
    pictures,
    addPicture: (picture) => setPictures((old) => ({ ...old, [picture.path]: picture })),
  };

  function change(value) {
    const next = { ...data, [tab]: value };
    if (tab === "projects") {
      // A skill points to its projects by name, so follow a project that gets a new name
      for (const project of value) {
        const old = data.projects.find(({ id }) => id === project.id);
        if (old && old.title !== project.title) {
          next.skills = renameIn(next.skills, old.title, project.title);
        }
      }
    }
    setData(next);
  }

  async function saveAll() {
    setSaved("");
    setError("");
    const found = sections.flatMap(({ name, title, field }) =>
      findProblems(field, tidy(data[name]), title)
    );
    setProblems(found);
    if (found.length > 0) return;

    // Only send pictures that are still used
    const all = Object.values(texts).join("");
    const used = Object.values(pictures).filter(({ name }) => all.includes(`"${name}"`));
    const names = sections.filter((one) => texts[pathOf(one)]).map(({ title }) => title);

    setBusy(true);
    try {
      const commit = await save(key, {
        texts,
        before,
        pictures: Object.fromEntries(used.map(({ path, base64 }) => [path, base64])),
        message: `Update ${names.join(", ").toLowerCase()} from the admin page`,
      });
      setBefore({ ...before, ...texts });
      setClean({ ...clean, ...texts });
      setSaved(commit);
    } catch (problem) {
      setError(problem.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <header className="admin-bar">
        <a href="/" className="logo" aria-label="D. Open the site">D<span>.</span></a>
        <button className="primary-button" onClick={saveAll} disabled={busy || !changed}>
          <Save size={18} /> {busy ? "Saving..." : changed ? "Save to site" : "Nothing to save"}
        </button>
        <button className="secondary-button" onClick={signOut} disabled={busy}>
          <LogOut size={18} /> Sign out
        </button>
      </header>

      <main className="admin">
        <h1>Edit your site</h1>

        <div className="admin-news" aria-live="polite">
          {error && <p className="admin-error">{error}</p>}
          {problems.length > 0 && (
            <div className="admin-error">
              <p>Not saved yet. Please fix:</p>
              <ul>
                {problems.map((problem) => (
                  <li key={problem}>{problem}</li>
                ))}
              </ul>
            </div>
          )}
          {saved && !changed && (
            <p className="admin-saved">
              Saved. Your site updates in a few minutes.{" "}
              <a
                href={`https://github.com/${OWNER}/${REPO}/commit/${saved}`}
                target="_blank"
                rel="noreferrer"
              >
                See the change on GitHub
              </a>
            </p>
          )}
        </div>

        <nav className="project-filters" aria-label="Parts of the site">
          {sections.map(({ name, title }) => (
            <button key={name} onClick={() => setTab(name)} aria-pressed={tab === name}>
              {title}
            </button>
          ))}
        </nav>

        <section className="admin-sheet" key={tab}>
          <h2>{section.title}</h2>
          <p>{section.help}</p>
          <SectionForm
            field={section.field}
            value={data[tab]}
            onChange={change}
            tools={tools}
          />
        </section>
      </main>
    </>
  );
}

export default AdminPage;
