import { useState } from "react";
import { POSTS, PROFILE } from "./data";
import { store } from "./hooks";
import Icon from "./Icon";

export function Journal() {
  return (
    <article>
      <div className="row">
        <h1>Journal</h1>
        <a href="#compose" className="btn primary">
          Write a story <i className="ti ti-pencil" />
        </a>
      </div>
      <p>
        Do you remember your first computer? I wrote about mine below. I’d love to hear what you did with
        yours.
      </p>
      {POSTS.map((p) => (
        <a className="item" key={p.slug} href={"#post-" + p.slug}>
          <Icon id="writing" />
          <div>
            <small>
              {p.author || PROFILE.name} · {p.minutes} min read
            </small>
            <h2>{p.title}</h2>
            {p.excerpt}
          </div>
        </a>
      ))}
      <p>
        <a href="feed.xml">Subscribe via RSS</a>
      </p>
    </article>
  );
}
export function Post({ p }) {
  return (
    <article>
      <a href="#writing">← Journal</a>
      <h1>{p.title}</h1>
      <small>
        By {p.author || PROFILE.name} · {p.minutes} min read
      </small>
      {p.slug === "my-first-pc" && <img src="assets/img/pc-case.jpg" alt="An open PC case" />}
      {p.body.map((t, i) => (t.startsWith("## ") ? <h2 key={i}>{t.slice(3)}</h2> : <p key={i}>{t}</p>))}
      {p.slug === "my-first-pc" && (
        <p>
          <a className="btn primary" href="#snake">
            Play the new browser version of Snake
          </a>
        </p>
      )}
      <a className="btn" href="#compose">
        Share your story
      </a>
    </article>
  );
}
const blank = { title: "", author: "", body: "" };
export function Editor() {
  const [draft, set] = useState(() => store.get("story-draft", blank));
  const [preview, show] = useState(false),
    [copied, copy] = useState(""),
    [saved, save] = useState(null);
  const { title, author, body } = draft;
  const subject = "[Story] " + title.trim();
  const text = "By " + author.trim() + "\n\n" + body.trim();
  const params = new URLSearchParams({ title: subject, body: text }).toString();
  const short = params.length < 1700;
  const url =
    "https://github.com/" +
    PROFILE.repo +
    "/issues/new?" +
    (short ? params : new URLSearchParams({ title: subject }));
  const mail =
    "mailto:" +
    PROFILE.email +
    "?subject=" +
    encodeURIComponent(subject) +
    (short ? "&body=" + encodeURIComponent(text) : "");
  function edit(next) {
    set(next);
    store.set("story-draft", next);
    copy("");
    save(JSON.stringify(store.get("story-draft", null)) === JSON.stringify(next));
  }
  async function copyText() {
    try {
      await navigator.clipboard.writeText(text);
      copy("Copied");
    } catch {
      copy("Select and copy the text above.");
    }
  }
  return (
    <article>
      <a href="#writing">← Journal</a>
      {preview ? (
        <>
          <h1>{title}</h1>
          <small>By {author}</small>
          <p className="draft">{body}</p>
          <button className="btn" onClick={() => show(false)}>
            Keep editing
          </button>
          <h2>Send for review</h2>
          <p>
            GitHub submissions are public and require a GitHub account. For a private submission, choose
            email. I review stories before they appear in the journal. Only submit your own writing that
            you want published under the name above.
          </p>
          {!short && (
            <p>
              <strong>
                Long story? Copy the text here and paste it into the message body in the next window.
              </strong>
            </p>
          )}
          <div className="buttons">
            <button className="btn" onClick={copyText}>
              {copied || "Copy story"}
            </button>
            <a target="_blank" rel="noreferrer" className="btn primary" href={url}>
              Open GitHub ↗
            </a>
            <a className="btn" href={mail}>
              Open email ↗
            </a>
          </div>
          <p>
            You’ll finish sending it there. If your mail app doesn’t open, send your story to{" "}
            {PROFILE.email}.
          </p>
        </>
      ) : (
        <>
          <h1>Write a story</h1>
          <p>Tell us about something you made, someone who taught you or a day you still remember.</p>
          <form
            className="writer"
            onSubmit={(e) => {
              e.preventDefault();
              show(true);
              e.currentTarget.closest(".content").scrollTop = 0;
            }}
          >
            {["title", "author", "body"].map((key, i) => {
              const Tag = i === 2 ? "textarea" : "input";
              return (
                <label key={key}>
                  {["Story title", "Name or pen name", "Your story"][i]}
                  <Tag
                    required
                    maxLength={[90, 45, 15000][i]}
                    value={draft[key]}
                    onChange={(e) => edit({ ...draft, [key]: e.target.value })}
                  />
                </label>
              );
            })}
            <small role="status">
              {saved === false
                ? "Saving is unavailable. Copy your text before leaving."
                : "Drafts stay in this browser until you clear them."}
            </small>
            <div className="buttons">
              <button className="btn primary" disabled={!title.trim() || !author.trim() || !body.trim()}>
                Preview story
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  if (confirm("Clear your local draft?")) edit(blank);
                }}
              >
                Clear draft
              </button>
            </div>
          </form>
        </>
      )}
    </article>
  );
}
