/* Fictional copy only. This feature is independent of the live office feed. */
(() => {
  "use strict";
  const panel = document.getElementById("office-incident");
  const pin = document.getElementById("office-incident-pin");
  if (!panel || !pin || new URLSearchParams(location.search).get("embed") === "1") return;
  const summary = panel.querySelector("summary");
  const dateLabel = document.getElementById("office-incident-date");
  const clock = document.getElementById("office-incident-clock");
  const story = document.getElementById("office-incident-story");
  const reports = [
    ["09:14", "Arthur occupied the only chair with lumbar support. The appeal was heard from the floor."],
    ["10:03", "Frank wrote ‘scraps’ on the specials board. Reginald called them ‘golden fragments of the sea’. Same price."],
    ["08:52", "Kenneth set the kettle to Do Not Disturb. It has taken six calls and boiled twice."],
    ["11:26", "Brian was asked to turn the bass down. He turned it down from upstairs. The ceiling remains in negotiations."],
    ["14:08", "Daisy pushed a pencil off the desk. Three witnesses described it as a controlled descent."],
    ["09:31", "Percy flagged an unnecessary comma. It lodged an appeal, which he corrected twice."],
    ["15:42", "Foreman George fixed the squeaky door. The replacement squeaks in a slightly more reassuring key."],
    ["12:16", "Spyro occupied Kenneth’s desk. Kenneth offered to brief him. Spyro briefly opened one eye."],
    ["10:47", "Filament made a prototype cat with an extra tail. Trixie is withholding approval until the two-tail model catches on."],
    ["13:22", "Arcade Archie asked for exact change. Frank handed him a bag of chips and told him to keep the vinegar."],
    ["08:59", "Shifty Sheila gave herself Tuesday off. Tuesday has not yet been told."],
    ["16:12", "There was a sound from the machine room. The machine room has asked that we describe it as applause."],
    ["11:11", "Boris opened the post. The letter inside asked him not to. Both parties are considering their position."],
    ["13:04", "Tilly took the end of the sofa. The cushion made no attempt to resist."],
    ["15:18", "Tweety scheduled a post about punctuality. It went out yesterday."],
    ["09:46", "Stockley counted the biscuits twice. The first count was accurate. The second was after tea."],
    ["14:33", "Dexter inspected the rug. It has been told to improve its attitude by Monday."],
    ["10:15", "Penny Pincher approved a new stapler on condition it share a desk with the old one."],
    ["16:49", "Reel Rupert filmed an office tour. Arthur refused another take on the grounds that he had already ignored the first one."],
    ["12:37", "Oddly Wilkins marked a fishing rod ‘not for sale’. It sold first."],
    ["09:08", "Mona called a press conference about the missing mug. Someone pointed out she was holding it. No further questions."],
    ["15:05", "Kraken Keith put a ‘wet floor’ sign beside his tank. The floor said it appreciated the warning."],
    ["11:57", "Frank tested the new gravy by standing a chip in it. At closing time the chip was still vertical."],
    ["14:41", "Clive Cloud offered to take the meeting outside. The minutes record a consensus among three seagulls."],
    ["08:43", "Sergeant Statute banned the phrase ‘while I’ve got you’. His announcement ran forty minutes over."],
    ["16:03", "Grant Grabber’s application for a second kettle has reached the consultation stage. The first kettle was not consulted."],
    ["13:52", "Vinnie Views tried a wide shot. Arthur moved nine inches and still managed to fill it."],
    ["17:02", "Arthur adjourned proceedings by walking off with the minutes. They were later found warm."],
  ];
  const dayMs = 86400000;
  const first = Date.UTC(2026, 11, 2);
  const london = new Intl.DateTimeFormat("en-GB", {timeZone:"Europe/London", year:"numeric", month:"2-digit", day:"2-digit"});
  const readable = new Intl.DateTimeFormat("en-GB", {timeZone:"UTC", day:"numeric", month:"long", year:"numeric"});
  let previous = null;
  function refresh() {
    const fields = Object.fromEntries(london.formatToParts(new Date()).map(part => [part.type, part.value]));
    const key = fields.year + "-" + fields.month + "-" + fields.day;
    if (key === previous) return;
    previous = key;
    const day = Date.UTC(+fields.year, +fields.month - 1, +fields.day);
    const i = (day - first) / dayMs;
    const [time, copy] = reports[((i % reports.length) + reports.length) % reports.length];
    dateLabel.dateTime = key;
    dateLabel.textContent = readable.format(day);
    clock.textContent = time;
    story.textContent = copy;
  }
  function openReport(event) {
    event?.preventDefault();
    refresh();
    panel.open = true;
    summary.focus({preventScroll:true});
    panel.scrollIntoView({block:"nearest", behavior:"instant"});
  }
  document.querySelector(".office-guide-report a")?.addEventListener("click", openReport);
  pin.addEventListener("click", openReport);
  refresh();
  panel.hidden = false;
  pin.hidden = false;
  document.querySelector(".office-guide-report")?.removeAttribute("hidden");
  if (location.hash === "#office-incident") panel.open = true;
  window.addEventListener("hashchange", () => {
    if (location.hash === "#office-incident") openReport();
  });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) refresh(); });
  window.addEventListener("pageshow", refresh);
  setInterval(() => { if (!document.hidden) refresh(); }, 15000);
})();
