/*
 * Backfeed feedback widget. Served as `/widget.js`, which fills in the two
 * addresses below. Plain JavaScript with no dependencies,
 * since it runs on other people's sites, inside a shadow root so neither side's
 * styles reach the other
 */
(() => {
  const INTAKE_URL = __INTAKE_URL__;
  const MATCHES_URL = __MATCHES_URL__;
  const HOME_URL = __HOME_URL__;

  const script = document.currentScript;
  const key = script?.dataset.key;
  if (!key || window.Backfeed) return;

  const label = script.dataset.label || "Feedback";
  const side = script.dataset.position === "left" ? "left" : "right";
  const hideButton = script.dataset.button === "hidden";

  const STYLES = `
    :host { all: initial; }
    * { box-sizing: border-box; font-family: system-ui, sans-serif; }
    button, select, textarea { font-size: 16px; }
    button { cursor: pointer; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
    .open {
      position: fixed; ${side}: max(16px, env(safe-area-inset-${side}));
      bottom: max(16px, env(safe-area-inset-bottom)); z-index: 2147483000;
      min-height: 44px; padding: 0 18px; border: 0; border-radius: 22px;
      background: #18181b; color: #fff; font-weight: 600;
      box-shadow: 0 4px 16px rgb(0 0 0 / .25);
    }
    dialog {
      width: min(420px, calc(100vw - 32px)); padding: 20px; border: 0;
      border-radius: 16px; background: #fff; color: #18181b;
      box-shadow: 0 16px 48px rgb(0 0 0 / .3);
    }
    dialog::backdrop { background: rgb(0 0 0 / .4); }
    h2 { margin: 0 0 16px; font-size: 18px; }
    form { display: grid; gap: 12px; }
    label { display: grid; gap: 6px; font-size: 14px; font-weight: 500; }
    select, textarea {
      width: 100%; padding: 10px; border: 1px solid #71717a;
      border-radius: 8px; background: #fff; color: inherit;
    }
    textarea { min-height: 120px; resize: vertical; }
    .trap { position: absolute; left: -9999px; }
    .row { display: flex; justify-content: flex-end; gap: 8px; }
    .row button {
      min-width: 88px; min-height: 44px; padding: 0 16px; border-radius: 8px;
      border: 1px solid #71717a; background: transparent; color: inherit;
    }
    .row button[type=submit] {
      border-color: #18181b; background: #18181b; color: #fff; font-weight: 600;
    }
    .row button:disabled { opacity: .6; cursor: default; }
    /* Room for the two-line thanks, so the form never jumps on send */
    [role=status] { margin: 0; font-size: 14px; line-height: 1.3; min-height: 2.6em; }
    [role=status] a { color: inherit; font-weight: 600; }
    .matches { padding: 12px; border-radius: 8px; background: #f4f4f5; font-size: 14px; }
    .matches p { margin: 0 0 4px; font-weight: 600; }
    .matches ul { margin: 0; padding: 0; list-style: none; }
    .matches a {
      display: flex; align-items: center; justify-content: space-between; gap: 12px;
      min-height: 44px; color: inherit; text-decoration: none;
    }
    .matches a:hover span:first-child { text-decoration: underline; }
    .matches span:first-child { overflow-wrap: anywhere; }
    .vote {
      flex: none; padding: 6px 12px; border: 1px solid #71717a;
      border-radius: 8px; font-weight: 600;
    }
    [hidden] { display: none !important; }
    .credit { margin: 12px 0 0; font-size: 12px; color: #52525b; }
    .credit a { color: inherit; }
    @media (prefers-color-scheme: dark) {
      dialog, select, textarea { background: #18181b; color: #fafafa; }
      .matches { background: #27272a; }
      .open, .row button[type=submit] { background: #fafafa; color: #18181b; }
      .credit { color: #a1a1aa; }
    }
  `;

  const host = document.createElement("div");
  const root = host.attachShadow({ mode: "open" });

  // A constructed sheet, so a site that forbids inline styles still gets them
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(STYLES);
  root.adoptedStyleSheets = [sheet];

  /** Create an element. Text is always set as text, never as HTML */
  const el = (tag, props = {}, ...children) => {
    const node = document.createElement(tag);
    for (const [name, value] of Object.entries(props)) {
      if (name in node) node[name] = value;
      else node.setAttribute(name, value);
    }
    node.append(...children);
    return node;
  };

  const type = el(
    "select",
    { name: "type" },
    el("option", { value: "feedback", textContent: "Idea" }),
    el("option", { value: "bug", textContent: "Problem" }),
    el("option", { value: "question", textContent: "Question" }),
    el("option", { value: "praise", textContent: "Praise" }),
  );
  const message = el("textarea", {
    name: "message",
    required: true,
    maxLength: 5000,
  });
  // Hidden from people and screen readers; a bot that fills it in is ignored
  const trap = el("input", {
    className: "trap",
    name: "website",
    tabIndex: -1,
    autocomplete: "off",
    "aria-hidden": "true",
  });
  // Ideas already on the board, so a repeat can become a vote
  const matchList = el("ul");
  const matches = el(
    "div",
    { className: "matches", hidden: true, "aria-live": "polite" },
    el("p", { textContent: "Already suggested? Vote for it" }),
    matchList,
  );
  const status = el("p", { role: "status" });
  const cancel = el("button", { type: "button", textContent: "Cancel" });
  const submit = el("button", { type: "submit", textContent: "Send" });
  const form = el(
    "form",
    { method: "post" },
    el("label", {}, "What kind of feedback is it?", type),
    el("label", {}, "Your feedback", message),
    matches,
    trap,
    status,
    el("div", { className: "row" }, cancel, submit),
  );
  const dialog = el(
    "dialog",
    { "aria-labelledby": "title" },
    el("h2", { id: "title", textContent: "Send feedback" }),
    form,
    el(
      "p",
      { className: "credit" },
      "Powered by ",
      el("a", {
        href: HOME_URL,
        target: "_blank",
        rel: "noopener",
        textContent: "Backfeed",
      }),
    ),
  );
  root.append(dialog);

  let isSending = false;
  // One id per message, so sending again after a lost reply is not stored twice
  let messageId = null;

  const open = () => {
    if (dialog.open) return;
    status.textContent = "";
    cancel.textContent = "Cancel";
    dialog.showModal();
    message.focus();
  };

  if (!hideButton) {
    root.prepend(
      el("button", {
        className: "open",
        type: "button",
        textContent: label,
        onclick: open,
      }),
    );
  }

  cancel.onclick = () => dialog.close();

  /** A write to Backfeed: no cookies, and no address of the page it came from */
  const request = (body) => ({
    method: "POST",
    credentials: "omit",
    referrerPolicy: "no-referrer",
    headers: { "content-type": "application/json", "x-backfeed-key": key },
    body: JSON.stringify(body),
  });

  /** Open one of the board's pages in a new tab, keeping the visitor's page */
  const boardLink = (href, ...children) =>
    el("a", { href, target: "_blank", rel: "noopener" }, ...children);

  const showMatches = (found) => {
    matchList.replaceChildren(
      ...found.map(({ title, url }) =>
        el(
          "li",
          {},
          boardLink(
            url,
            el("span", { textContent: title }),
            el("span", { className: "vote", textContent: "Vote" }),
          ),
        ),
      ),
    );
    matches.hidden = !found.length;
  };

  // Whether this text was already compared with the board
  let isCompared = false;

  const resetMatches = () => {
    isCompared = false;
    submit.textContent = "Send";
    showMatches([]);
  };

  /**
   * Look for the same idea on the board. This runs on send, never while typing,
   * so nothing leaves the page before its writer means it to. It only helps, so
   * a failure finds nothing
   */
  const findMatches = async () => {
    // Praise and questions are not votable
    if (type.value !== "feedback" && type.value !== "bug") return [];

    try {
      const response = await fetch(
        MATCHES_URL,
        request({ draft: message.value }),
      );
      return response.ok ? (await response.json()).matches : [];
    } catch {
      return [];
    }
  };

  const onEdit = () => {
    messageId = null;
    resetMatches();
  };
  message.oninput = onEdit;
  type.onchange = onEdit;

  form.onsubmit = async (event) => {
    event.preventDefault();
    if (isSending || !message.value.trim()) return;

    isSending = true;
    submit.disabled = true;
    status.textContent = "Sending...";
    messageId ??= `widget-${Date.now()}-${Math.random().toString(36).slice(2)}`;

    try {
      if (!isCompared) {
        const found = await findMatches();
        isCompared = true;
        if (found.length) {
          showMatches(found);
          submit.textContent = "Send anyway";
          status.textContent = "";
          return;
        }
      }

      const response = await fetch(
        INTAKE_URL,
        request({
          message: message.value,
          type: type.value,
          pageUrl: `${location.origin}${location.pathname}`,
          externalId: messageId,
          website: trap.value || undefined,
        }),
      );
      if (!response.ok) throw new Error();
      const { boardUrl } = await response.json();

      form.reset();
      messageId = null;
      resetMatches();
      cancel.textContent = "Close";
      status.replaceChildren(
        "Thanks! Your feedback was sent.",
        ...(boardUrl
          ? [" ", boardLink(boardUrl, "See and vote on other ideas")]
          : []),
      );
    } catch {
      status.textContent = "That did not send. Please try again.";
    } finally {
      isSending = false;
      submit.disabled = false;
    }
  };

  window.Backfeed = { open };

  const mount = () => document.body.append(host);
  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount);
})();
