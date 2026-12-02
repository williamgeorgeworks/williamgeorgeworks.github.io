/* Native links sit over the pixel props. World coordinates are shared with office.js. */
(() => {
  "use strict";
  if (typeof EMBED === "undefined" || EMBED || !canvas) return;
  const tag = (key, x, y, width = 0, height = 0) => {
    const link = document.querySelector('[data-office-door="' + key + '"]');
    if (!link) return;
    link.style.left = (x / W * 100) + "%";
    link.style.top = (y / H * 100) + "%";
    if (width) link.style.width = (width / W * 100) + "%";
    if (height) link.style.height = (height / H * 100) + "%";
    link.hidden = false;
  };
  tag("arcade", CABINET.x + CABINET.w / 2, CABINET.y + CABINET.h / 2, CABINET.w, CABINET.h);
  const brian = desks.find(desk => desk.id === "brian");
  if (brian) tag("records", brian.x + 34, brian.y + 31);
  /* The right arm is the shortcut; the cushions and their occupants still belong to the canvas. */
  tag("sofa", SOFA.x + SOFA.w - 18, SOFA.y + SOFA.h - 20);
})();
