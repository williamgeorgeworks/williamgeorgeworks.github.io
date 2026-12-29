/* Seasonal trim retired 29 December 2026. Older cached pages can still request this file.
   Keep the historical Advent calendar and comics intact. */
(function(){
  document.documentElement.classList.remove("wgw-xmas","wgw-xmas-quiet");
  document.querySelectorAll(".wgw-xmas-banner").forEach(function(el){el.remove();});
  document.querySelectorAll("[data-wgw-xmas]").forEach(function(el){el.hidden=true;});
})();
