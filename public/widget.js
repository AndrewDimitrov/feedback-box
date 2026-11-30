/*
 * Feedback Box widget.
 * <script src="https://YOUR-DOMAIN/widget.js" data-board="your-slug" async></script>
 * Optional: data-color="#7c3aed" (defaults to the board colour) data-label="Feedback"
 */
(function () {
  if (window.__feedbackBox) return;
  window.__feedbackBox = true;

  var script = document.currentScript || document.querySelector("script[data-board][src*='widget.js']");
  if (!script) return;
  var board = script.getAttribute("data-board");
  var customColor = script.getAttribute("data-color");
  var label = script.getAttribute("data-label") || "Feedback";
  var api = new URL(script.src).origin + "/api/feedback";
  var boardUrl = null;

  // Shadow DOM keeps the host page's CSS out of the widget and vice versa.
  var host = document.createElement("div");
  host.id = "feedback-box-widget";
  host.style.setProperty("--c", customColor || "#1b1530");
  document.body.appendChild(host);
  var root = host.attachShadow({ mode: "open" });

  root.innerHTML =
    "<style>" +
    ":host{all:initial}" +
    "*{box-sizing:border-box;font-family:ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif}" +
    ".fab{position:fixed;right:20px;bottom:20px;z-index:2147483000;display:flex;align-items:center;gap:8px;border:2px solid #1b1530;border-radius:999px;padding:11px 18px;background:var(--c);color:var(--ci,#fff);font-size:15px;font-weight:700;cursor:pointer;box-shadow:3px 3px 0 #1b1530;transition:transform .15s}" +
    ".fab:hover{transform:translate(-1px,-1px)}" +
    ".panel{position:fixed;right:20px;bottom:82px;z-index:2147483000;width:340px;max-width:calc(100vw - 40px);max-height:min(540px,calc(100vh - 110px));display:none;flex-direction:column;border:2px solid #1b1530;border-radius:18px;overflow:hidden;background:#fff;color:#1b1530;box-shadow:5px 5px 0 #1b1530}" +
    ".panel.open{display:flex;animation:pop .18s ease-out}" +
    "@keyframes pop{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}" +
    ".head{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;background:var(--c);color:var(--ci,#fff);border-bottom:2px solid #1b1530}" +
    ".head b{font-size:15px}.head small{display:block;opacity:.85;font-size:12px;margin-top:2px}" +
    ".x{border:0;background:transparent;color:inherit;font-size:22px;line-height:1;cursor:pointer}" +
    ".body{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:8px;background:#f7f5fd}" +
    ".msg{max-width:85%;padding:9px 12px;border-radius:14px;font-size:14px;line-height:1.4;white-space:pre-wrap;word-wrap:break-word}" +
    ".bot{align-self:flex-start;background:#fff;border:1.5px solid #1b1530;border-bottom-left-radius:4px}" +
    ".me{align-self:flex-end;background:#1b1530;color:#fff;border-bottom-right-radius:4px}" +
    ".foot{padding:10px;border-top:2px solid #1b1530;background:#fff;display:flex;flex-direction:column;gap:8px}" +
    ".foot.hide{display:none}" +
    "textarea,input{width:100%;border:1.5px solid #1b1530;border-radius:10px;padding:9px 11px;font-size:14px;color:#1b1530;background:#fff;resize:none;outline:none}" +
    "textarea:focus,input:focus{box-shadow:0 0 0 3px color-mix(in srgb,var(--c) 30%,transparent)}" +
    ".send{border:2px solid #1b1530;border-radius:10px;padding:10px;background:var(--c);color:var(--ci,#fff);font-weight:700;font-size:14px;cursor:pointer}" +
    ".send:disabled{opacity:.6;cursor:default}" +
    ".err{color:#dc2626;font-size:12px}.err:empty{display:none}" +
    ".links{display:flex;gap:14px;align-self:flex-start}" +
    ".link{border:0;background:none;color:#1b1530;font-size:13px;font-weight:600;text-decoration:underline;cursor:pointer;padding:2px 0}" +
    ".brand{text-align:center;font-size:11px;color:#8b86a3;padding:6px;background:#fff}" +
    "</style>" +
    "<button class='fab' aria-haspopup='dialog'>💡 <span></span></button>" +
    "<div class='panel' role='dialog' aria-label='Send feedback'>" +
    "<div class='head'><div><b>Share your feedback</b><small>Ideas, bugs, anything</small></div><button class='x' aria-label='Close'>×</button></div>" +
    "<div class='body' aria-live='polite'></div>" +
    "<form class='foot'>" +
    "<textarea rows='3' maxlength='2000' placeholder='I wish I could…' required></textarea>" +
    "<input type='email' maxlength='120' placeholder='Email (optional, for updates)'>" +
    "<div class='err'></div>" +
    "<button class='send' type='submit'>Send</button>" +
    "</form>" +
    "<div class='brand'>Powered by Feedback Box</div>" +
    "</div>";

  var fab = root.querySelector(".fab");
  var panel = root.querySelector(".panel");
  var body = root.querySelector(".body");
  var form = root.querySelector(".foot");
  var textarea = form.querySelector("textarea");
  var email = form.querySelector("input");
  var err = form.querySelector(".err");
  var send = form.querySelector(".send");
  fab.querySelector("span").textContent = label;

  function bubble(text, who) {
    var el = document.createElement("div");
    el.className = "msg " + who;
    el.textContent = text;
    body.appendChild(el);
    body.scrollTop = body.scrollHeight;
  }

  function start() {
    body.innerHTML = "";
    form.classList.remove("hide");
    textarea.value = "";
    err.textContent = "";
    bubble("Hey 👋 Got an idea, or found something broken?", "bot");
    bubble("Tell us below. Every message gets read.", "bot");
    textarea.focus();
  }

  function toggle(open) {
    panel.classList.toggle("open", open);
    if (open && !body.childElementCount) start();
  }

  fab.onclick = function () {
    toggle(!panel.classList.contains("open"));
  };
  root.querySelector(".x").onclick = function () {
    toggle(false);
  };
  root.addEventListener("keydown", function (e) {
    if (e.key === "Escape") toggle(false);
  });

  form.onsubmit = function (e) {
    e.preventDefault();
    var message = textarea.value.trim();
    if (!message) return;
    send.disabled = true;
    err.textContent = "";
    fetch(api, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ board: board, message: message, email: email.value.trim(), pageUrl: location.href }),
    })
      .then(function (r) {
        return r.json();
      })
      .then(function (res) {
        if (!res.ok) throw new Error(res.error || "Something went wrong.");
        form.classList.add("hide");
        bubble(message, "me");
        bubble("Thanks! 🙌 It's on our board now, where others can upvote it.", "bot");
        var links = document.createElement("div");
        links.className = "links";
        if (boardUrl) {
          var a = document.createElement("a");
          a.className = "link";
          a.href = boardUrl;
          a.target = "_blank";
          a.rel = "noopener";
          a.textContent = "See the board →";
          links.appendChild(a);
        }
        var again = document.createElement("button");
        again.className = "link";
        again.type = "button";
        again.textContent = "Send another";
        again.onclick = start;
        links.appendChild(again);
        body.appendChild(links);
      })
      .catch(function (e2) {
        err.textContent = e2.message || "Couldn't send. Please try again.";
      })
      .finally(function () {
        send.disabled = false;
      });
  };

  // Board name, colour and public link.
  fetch(api + "?board=" + encodeURIComponent(board))
    .then(function (r) {
      return r.ok ? r.json() : null;
    })
    .then(function (res) {
      if (!res) return;
      root.querySelector(".head b").textContent = "Feedback for " + res.name;
      if (!customColor && res.color) {
        host.style.setProperty("--c", res.color);
        host.style.setProperty("--ci", res.ink);
      }
      boardUrl = res.boardUrl;
    })
    .catch(function () {});

  // Lets the dashboard preview remove the widget when you navigate away.
  window.__feedbackBoxDestroy = function () {
    host.remove();
    window.__feedbackBox = false;
  };
})();
