/* UI Lab back banner: a thin bar at the top of each demo page, only when opened on its own. */
(function () {
  if (window.self !== window.top) return;
  var path = window.location.pathname.split("/").filter(Boolean);
  var slug = path.length >= 2 ? path[path.length - 2] : "";
  var href = "../../index.html" + (slug ? "#/demo/" + slug : "");

  var css = ''
    + '.ui-lab-backbar{position:fixed;top:0;left:0;right:0;z-index:2147483647;display:flex;align-items:center;gap:.5rem;height:36px;padding:0 14px;box-sizing:border-box;background:#1b1a17;color:#faf5ec;font:500 13px/1 Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif;letter-spacing:.01em;box-shadow:0 1px 0 rgba(0,0,0,.2);text-align:left;}'
    + '.ui-lab-backbar a{display:inline-flex;align-items:center;gap:.45rem;color:#faf5ec;text-decoration:none;padding:.4rem .1rem;border-radius:4px;}'
    + '.ui-lab-backbar a:hover{color:#ffb38a;}'
    + '.ui-lab-backbar .ui-lab-backbar-home{margin-left:auto;opacity:.75;font-weight:400;}'
    + 'body{padding-top:36px !important;}';

  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  var bar = document.createElement("div");
  bar.className = "ui-lab-backbar";
  bar.setAttribute("role", "navigation");
  bar.setAttribute("aria-label", "UI Lab");

  var back = document.createElement("a");
  back.href = href;
  back.innerHTML = "&larr; Go back to UI Lab";
  back.addEventListener("click", function (e) {
    if (document.referrer && document.referrer.indexOf(window.location.origin) === 0 && window.history.length > 1) {
      e.preventDefault();
      window.history.back();
    }
  });

  var home = document.createElement("a");
  home.href = "../../index.html#/";
  home.className = "ui-lab-backbar-home";
  home.textContent = "All demos";

  bar.appendChild(back);
  bar.appendChild(home);
  document.body.insertBefore(bar, document.body.firstChild);
})();
