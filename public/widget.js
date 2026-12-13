(function () {
  var script = document.currentScript;
  var key = script && script.getAttribute("data-key");
  if (!key) return;
  var api = new URL(script.src).origin + "/api/widget";
  var visitor;
  try {
    visitor = localStorage.getItem("cs_visitor") || crypto.randomUUID();
    localStorage.setItem("cs_visitor", visitor);
  } catch (e) { visitor = String(Math.random()).slice(2, 14); }
  var conversation = null;
  function post(data) {
    return fetch(api, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }).then(function (r) { return r.json(); });
  }
  function el(tag, css, text) {
    var n = document.createElement(tag);
    n.style.cssText = css;
    if (text) n.textContent = text;
    return n;
  }
  var button = el("button", "position:fixed;right:20px;bottom:20px;z-index:2147483646;width:56px;height:56px;border-radius:50%;border:0;background:#4c12a1;color:#fff;font-size:22px;cursor:pointer;box-shadow:0 8px 24px #0004");
  button.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg>';
  button.setAttribute("aria-label", "Open chat");
  var panel = el("div", "display:none;position:fixed;right:20px;bottom:88px;z-index:2147483646;width:min(360px,calc(100vw - 40px));height:min(500px,70vh);flex-direction:column;background:#fbf9f7;border:1px solid #ddd;border-radius:16px;box-shadow:0 20px 60px #0003;font:14px/1.45 Helvetica,Arial,sans-serif;color:#242326;overflow:hidden");
  var head = el("div", "padding:14px 16px;background:#4c12a1;color:#fff;font-weight:600", "Miles: AI assistant");
  var log = el("div", "flex:1;overflow-y:auto;padding:12px");
  var form = el("form", "display:flex;gap:8px;padding:10px;border-top:1px solid #eee");
  var input = el("input", "flex:1;border:1px solid #ddd;border-radius:8px;padding:9px");
  input.placeholder = "Type your question";
  input.maxLength = 1000;
  input.setAttribute("aria-label", "Your message");
  var send = el("button", "border:0;border-radius:8px;background:#4c12a1;color:#fff;padding:0 14px;cursor:pointer", "Send");
  form.append(input, send);
  panel.append(head, log, form);
  function bubble(text, mine) {
    var b = el("div", "white-space:pre-wrap;margin:6px 0;padding:9px 12px;border-radius:12px;max-width:85%;" + (mine ? "margin-left:auto;background:#e9dcfb" : "background:#fff;border:1px solid #eee"), text);
    log.append(b);
    log.scrollTop = log.scrollHeight;
    return b;
  }
  button.onclick = function () {
    var open = panel.style.display === "none";
    panel.style.display = open ? "flex" : "none";
    if (open) input.focus();
  };
  form.onsubmit = function (e) {
    e.preventDefault();
    var text = input.value.trim();
    if (!text || send.disabled) return;
    input.value = "";
    bubble(text, true);
    var wait = bubble("…");
    send.disabled = true;
    post({ type: "chat", key: key, conversation: conversation, message: text })
      .then(function (r) { conversation = r.conversation || conversation; wait.textContent = r.reply || r.error || "Sorry, something went wrong."; })
      .catch(function () { wait.textContent = "Connection problem. Please try again."; })
      .finally(function () { send.disabled = false; });
  };
  post({ type: "visit", key: key, visitor: visitor, url: location.pathname.slice(0, 500), referrer: document.referrer.slice(0, 500) })
    .then(function (r) {
      if (!r.ok) return;
      document.body.append(panel, button);
      bubble(r.greeting);
    })
    .catch(function () {});
})();
