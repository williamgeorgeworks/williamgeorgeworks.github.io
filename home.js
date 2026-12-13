/* Home page: put the newest edition's headline on the Daily Row and Gaming Row lines.
   Reads the small RSS feeds (news.xml, gaming.xml). If anything fails, the plain description stays. */
(function () {
  "use strict";
  var pick = document.getElementById("home-season");
  if (pick) {
    // The Christmas counter already offers the calendar and the comic.
    if (document.querySelector('[data-wgw-xmas]:not([hidden])')) {
      var art = pick.querySelector("[data-pick-mark]");
      art.className = "home-pick-art home-pick-cover";
      var portrait = new Image();
      portrait.alt = "";
      portrait.src = "portraits/arthur.jpg";
      art.replaceChildren(portrait);
      pick.querySelector(".scrawl").textContent = "In the dock";
      pick.querySelector("[data-pick-title]").textContent = "Summon the Tribunal";
      pick.querySelector("[data-pick-copy]").textContent = "Who gets the last roast potato? Put your row to a judge who sleeps through most of the evidence.";
      var link = pick.querySelector("[data-pick-link]");
      link.href = "tribunal.html";
      link.textContent = "Get a verdict";
    }
  }
  if (!window.fetch || !window.DOMParser) return;
  var spots = document.querySelectorAll("[data-latest]");
  function ukDay(d) { try { return d.toLocaleDateString("en-GB", { timeZone: "Europe/London" }); } catch (e) { return d.toDateString(); } }
  [].forEach.call(spots, function (el) {
    fetch(el.getAttribute("data-latest"), { cache: "no-cache" }).then(function (r) { return r.ok ? r.text() : ""; }).then(function (txt) {
      if (!txt) return;
      var item = new DOMParser().parseFromString(txt, "application/xml").querySelector("item");
      if (!item) return;
      var title = (item.querySelector("title") || {}).textContent, when = new Date((item.querySelector("pubDate") || {}).textContent || "");
      if (!title) return;
      var today = !isNaN(when) && ukDay(when) === ukDay(new Date());
      el.textContent = (today ? "Today: " : "Latest: ") + "“" + title.trim() + "”";
    }).catch(function () {});
  });
})();
