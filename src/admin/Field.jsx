import { useId, useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { emptyItem, nameOf } from "./fields";
import { preparePicture } from "./pictures";

// tools: { projects: names of all projects, pictures: new ones, addPicture }

function Picture({ field, item, onChange, tools }) {
  const id = useId();
  const [error, setError] = useState("");
  const name = item[field.key];
  const added = tools.pictures[`public/${field.folder}/${name}`];

  async function choose(event) {
    const file = event.target.files[0];
    event.target.value = ""; // so the same file can be chosen again
    if (!file) return;
    setError("");
    try {
      const picture = await preparePicture(file, field);
      tools.addPicture(picture);
      const changes = { [field.key]: picture.name };
      if (field.small) {
        const small = await preparePicture(file, { ...field, width: 800, ending: "-small" });
        tools.addPicture(small);
        changes[field.small] = small.name;
      }
      onChange(changes);
    } catch (problem) {
      setError(problem.message);
    }
  }

  function remove() {
    onChange({ [field.key]: "", ...(field.small && { [field.small]: "" }) });
  }

  return (
    <div className="admin-field">
      <label htmlFor={id}>{field.label}</label>
      {field.hint && <p>{field.hint}</p>}
      {name && <img src={added?.url ?? `/${field.folder}/${name}`} alt={`${field.label} now`} />}
      <div className="admin-row">
        <input id={id} type="file" accept="image/jpeg,image/png,image/webp" onChange={choose} />
        {name && (
          <button type="button" onClick={remove}>
            Remove picture
          </button>
        )}
      </div>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}

function List({ field, value, onChange, tools }) {
  const [asking, setAsking] = useState(null); // the item you may delete
  const [opened, setOpened] = useState(null); // the item you just added

  function change(index, changes) {
    onChange(value.map((item, place) => (place === index ? { ...item, ...changes } : item)));
  }

  function move(index, step) {
    const next = [...value];
    [next[index], next[index + step]] = [next[index + step], next[index]];
    onChange(next);
  }

  function add() {
    const item = { ...emptyItem(field.fields), id: crypto.randomUUID() };
    setOpened(item.id);
    onChange(field.newFirst ? [item, ...value] : [...value, item]);
  }

  return (
    <div className="admin-list">
      <button type="button" onClick={add}>
        <Plus size={18} /> Add {field.item}
      </button>

      {value.map((item, index) => {
        const name = nameOf(item, field.fields);
        return (
          <details key={item.id} open={item.id === opened || undefined}>
            <summary>{name}</summary>
            <div className="admin-item">
              <Fields
                fields={field.fields}
                item={item}
                onChange={(changes) => change(index, changes)}
                tools={tools}
              />
              <div className="admin-row">
                <button type="button" disabled={index === 0} onClick={() => move(index, -1)}>
                  <ArrowUp size={18} /> Move up
                </button>
                <button
                  type="button"
                  disabled={index === value.length - 1}
                  onClick={() => move(index, 1)}
                >
                  <ArrowDown size={18} /> Move down
                </button>
                {asking === item.id ? (
                  <>
                    <button
                      type="button"
                      className="admin-danger"
                      onClick={() => onChange(value.filter((other) => other !== item))}
                    >
                      Yes, delete {name}
                    </button>
                    <button type="button" onClick={() => setAsking(null)}>
                      Keep it
                    </button>
                  </>
                ) : (
                  <button type="button" onClick={() => setAsking(item.id)}>
                    <Trash2 size={18} /> Delete
                  </button>
                )}
              </div>
            </div>
          </details>
        );
      })}
    </div>
  );
}

function Field({ field, item, onChange, tools }) {
  const id = useId();
  const value = item[field.key];
  const set = (next) => onChange({ [field.key]: next });

  if (field.kind === "picture") {
    return <Picture field={field} item={item} onChange={onChange} tools={tools} />;
  }

  if (field.kind === "list") {
    return (
      <fieldset className="admin-field">
        <legend>{field.label}</legend>
        <List field={field} value={value} onChange={set} tools={tools} />
      </fieldset>
    );
  }

  if (field.kind === "choices") {
    const options = field.options === "projects" ? tools.projects : field.options;
    return (
      <fieldset className="admin-field">
        <legend>{field.label}</legend>
        <div className="admin-row">
          {options.map((option) => (
            <label key={option} className="admin-tick">
              <input
                type="checkbox"
                checked={value.includes(option)}
                onChange={(event) =>
                  set(event.target.checked ? [...value, option] : value.filter((one) => one !== option))
                }
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>
    );
  }

  if (field.kind === "tick") {
    return (
      <div className="admin-field">
        <label className="admin-tick">
          <input
            type="checkbox"
            checked={Boolean(value)}
            onChange={(event) => set(event.target.checked)}
            aria-describedby={field.hint && `${id}-hint`}
          />
          {field.label}
        </label>
        {field.hint && <p id={`${id}-hint`}>{field.hint}</p>}
      </div>
    );
  }

  // The rest are boxes to type in. Lists of words are joined to edit them.
  const joiner = { commas: ",", lines: "\n" }[field.kind];
  const shared = {
    id,
    value: joiner ? value.join(joiner) : (value ?? ""),
    onChange: (event) => set(joiner ? event.target.value.split(joiner) : event.target.value),
    "aria-describedby": field.hint && `${id}-hint`,
    required: field.need,
  };

  return (
    <div className="admin-field">
      <label htmlFor={id}>{field.label}</label>
      {field.hint && <p id={`${id}-hint`}>{field.hint}</p>}
      {field.kind === "long" || field.kind === "lines" ? (
        <textarea rows={field.kind === "lines" ? 5 : 3} {...shared} />
      ) : (
        <input type="text" placeholder={field.kind === "link" ? "https://" : undefined} {...shared} />
      )}
    </div>
  );
}

function Fields({ fields, item, onChange, tools }) {
  return fields.map((field) => (
    <Field key={field.key} field={field} item={item} onChange={onChange} tools={tools} />
  ));
}

// Shows a whole section: either a list of items or one group of fields
function SectionForm({ field, value, onChange, tools }) {
  return field.kind === "list" ? (
    <List field={field} value={value} onChange={onChange} tools={tools} />
  ) : (
    <Fields
      fields={field.fields}
      item={value}
      onChange={(changes) => onChange({ ...value, ...changes })}
      tools={tools}
    />
  );
}

export default SectionForm;
