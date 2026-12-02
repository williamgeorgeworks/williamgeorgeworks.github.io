/* Christmas trim, 1 December–5 January inclusive (UK calendar).
   Preview with ?xmas=1–25, or ?xmas=0 to hide the shared trim. */
(function () {
  "use strict";
  var ownScript = document.currentScript;
  var trimOnly = ownScript && ownScript.hasAttribute("data-trim-only");
  var header = document.querySelector("header.site");
  if (!header || new URLSearchParams(location.search).get("embed") === "1") return;
  var params = new URLSearchParams(location.search);
  var preview = params.get("xmas");
  var forced = preview !== null && /^\d+$/.test(preview);
  var london = new Intl.DateTimeFormat("en-GB", {timeZone:"Europe/London", month:"numeric", day:"numeric"});
  var root = document.documentElement;
  var leaf = location.pathname.split("/").pop();
  var quiet = /^(books|lancashire-ghost-stories|taster)\.html$/.test(leaf);
  var features = Array.from(document.querySelectorAll("[data-wgw-xmas]"));
  var bar, styleAdded = false, last = null, silenced = false;

  function dateDay() {
    if (forced) return Math.min(Number(preview), 25);
    var fields = {};
    london.formatToParts(new Date()).forEach(function (part) { fields[part.type] = Number(part.value); });
    if (fields.month === 12) return Math.min(fields.day, 25);
    if (fields.month === 1 && fields.day <= 5) return 25;
    return 0;
  }
  function bannerOff() {
    if (silenced) return true;
    try { return !forced && sessionStorage.getItem("wgwXmasBanner") === "off"; } catch (e) { return false; }
  }
  function addStyle() {
    if (styleAdded) return;
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = ownScript ? new URL("xmas-trim.css?v=20261202a", ownScript.src).href : "xmas-trim.css?v=20261202a";
    document.head.appendChild(link);
    styleAdded = true;
  }
  function updateBanner(day) {
    if (bar) { bar.remove(); bar = null; }
    if (!day || trimOnly || bannerOff()) return;
    bar = document.createElement("div");
    bar.className = "wgw-xmas-banner";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Christmas advent calendar");
    /* Inline enough styling for the bar to look sensible while the trim CSS loads. */
    bar.style.cssText = "background:#0d2218;color:#f6ecd2;border-bottom:3px solid #d9a93f;padding:8px 48px 8px 16px;text-align:center;font:600 16px/1.4 Georgia,serif;position:relative";
    var msg = day <= 24
      ? "Door " + day + " of Arthur’s Advent Calendar is open. "
      : "Merry Christmas from Arthur. All 24 doors are open. ";
    bar.appendChild(document.createTextNode("❄ " + msg));
    var a = document.createElement("a");
    a.href = "advent-calendar.html";
    a.textContent = day <= 24 ? "Open it" : "Have a look";
    a.style.cssText = "color:#f1c65f;text-decoration:underline";
    bar.appendChild(a);
    var x = document.createElement("button");
    x.type = "button";
    x.textContent = "×";
    x.setAttribute("aria-label", "Dismiss the Christmas banner");
    x.style.cssText = "position:absolute;right:3px;top:50%;transform:translateY(-50%);background:none;border:0;color:#f6ecd2;font-size:25px;line-height:1;cursor:pointer;width:44px;min-height:32px";
    x.onclick = function () {
      silenced = true;
      bar.remove(); bar = null;
      try { if (!forced) sessionStorage.setItem("wgwXmasBanner", "off"); } catch (e) {}
    };
    bar.appendChild(x);
    header.parentNode.insertBefore(bar, header);
  }
  function refresh() {
    var day = dateDay();
    if (day === last) return;
    last = day;
    if (day) addStyle();
    root.classList.toggle("wgw-xmas", Boolean(day));
    root.classList.toggle("wgw-xmas-quiet", Boolean(day) && quiet);
    features.forEach(function (item) { item.hidden = !day; });
    updateBanner(day);
  }
  refresh();
  if (!forced) {
    setInterval(function () { if (!document.hidden) refresh(); }, 30000);
    document.addEventListener("visibilitychange", function () { if (!document.hidden) refresh(); });
    window.addEventListener("pageshow", refresh);
  }
})();
