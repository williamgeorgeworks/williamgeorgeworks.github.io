/* Home page: put the newest edition's headline on the Daily Row and Gaming Row lines.
   Reads the small RSS feeds (news.xml, gaming.xml). If anything fails, the plain description stays. */
(function () {
  "use strict";
  var pick = document.getElementById("home-season");
  if (pick) {
    var now = new Date();
    var month;
    try { month = Number(now.toLocaleDateString("en-GB", { month: "numeric", timeZone: "Europe/London" })); }
    catch (e) { month = now.getMonth() + 1; }
    if (month === 12) {
      pick.querySelector("[data-pick-mark]").textContent = "24";
      pick.querySelector("[data-pick-title]").textContent = "Arthur’s Advent Calendar";
      pick.querySelector("[data-pick-copy]").textContent = "One door a day in December. The Chief Justice was not consulted about the workload.";
      var link = pick.querySelector("[data-pick-link]");
      link.href = "advent-calendar.html";
      link.textContent = "Open the calendar";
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
