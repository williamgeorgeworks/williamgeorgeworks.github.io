/* Music page sharing. Plain links only: no third-party scripts or trackers.
   Each .wg-share row needs data-share-url, data-share-title and data-share-text.
   Render the fallback links in the HTML for visitors without JavaScript;
   a row containing only these data attributes gets its controls from this script.
   Optional timed switch: data-share-after-url, data-share-after-text, data-share-at. */
(function () {
  'use strict';
  var enc = encodeURIComponent;
  var premiereCard = document.getElementById('celebration-2027');

  var services = [
    { name: 'whatsapp', label: 'WhatsApp', href: function (d) {
      return 'https://wa.me/?text=' + enc(d.text + ' ' + d.url);
    } },
    { name: 'x', label: 'X', href: function (d) {
      return 'https://twitter.com/intent/tweet?text=' + enc(d.text) + '&url=' + enc(d.url);
    } },
    { name: 'facebook', label: 'Facebook', href: function (d) {
      return 'https://www.facebook.com/sharer/sharer.php?u=' + enc(d.url);
    } },
    { name: 'email', label: 'Email', href: function (d) {
      return 'mailto:?subject=' + enc(d.title) + '&body=' + enc(d.text + '\n\n' + d.url);
    } }
  ];

  function data(row) {
    var d = row.dataset;
    var now = premiereCard && premiereCard.wgMusicNow ? premiereCard.wgMusicNow() : Date.now();
    var switched = !!d.shareAfterUrl && !!d.shareAt && now >= Date.parse(d.shareAt);
    return {
      url: switched ? d.shareAfterUrl : d.shareUrl,
      title: d.shareTitle || document.title,
      text: switched && d.shareAfterText ? d.shareAfterText : (d.shareText || d.shareTitle || document.title)
    };
  }

  function button(className, text) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = className;
    b.textContent = text;
    return b;
  }

  function legacyCopy(text) {
    var focused = document.activeElement;
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    area.remove();
    if (focused && focused.focus) focused.focus({ preventScroll: true });
    return ok;
  }

  var rows = Array.prototype.slice.call(document.querySelectorAll('.wg-share[data-share-url]'));

  function refresh(row) {
    var d = data(row);
    services.forEach(function (service) {
      var link = row.querySelector('[data-share-service="' + service.name + '"]');
      if (link) {
        var href = service.href(d);
        if (link.getAttribute('href') !== href) link.setAttribute('href', href);
      }
    });
    return d;
  }

  rows.forEach(function (row) {
    var title = row.dataset.shareTitle || document.title;
    var fallback = row.querySelector('.wg-share-fallback');
    if (!fallback) {
      row.setAttribute('role', 'group');
      row.setAttribute('aria-label', 'Share ' + title);
      var label = document.createElement('span');
      label.className = 'wg-share-label';
      label.textContent = 'Share';
      label.setAttribute('aria-hidden', 'true');
      fallback = document.createElement('div');
      fallback.className = 'wg-share-fallback';
      services.forEach(function (service) {
        var a = document.createElement('a');
        a.className = 'wg-share-chip';
        a.setAttribute('data-share-service', service.name);
        a.textContent = service.label;
        if (service.name === 'email') {
          a.setAttribute('aria-label', 'Email ' + title);
        } else {
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.setAttribute('aria-label', 'Share ' + title + ' on ' + service.label + ' (opens in a new tab)');
        }
        fallback.appendChild(a);
      });
      row.appendChild(label);
      row.appendChild(fallback);
    }
    refresh(row);

    var status = document.createElement('span');
    status.className = 'wg-share-status';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    row.appendChild(status);

    var copy = button('wg-share-chip wg-share-copy', 'Copy link');
    copy.setAttribute('aria-label', 'Copy link to ' + title);
    fallback.appendChild(copy);
    var resetTimer = null;

    function copied(ok) {
      clearTimeout(resetTimer);
      copy.textContent = ok ? 'Copied!' : 'Copy failed';
      status.textContent = ok ? 'Link copied.' : 'Could not copy the link.';
      resetTimer = setTimeout(function () {
        copy.textContent = 'Copy link';
        status.textContent = '';
      }, 2000);
    }

    copy.addEventListener('click', function () {
      var url = refresh(row).url;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          copied(true);
        }, function () {
          copied(legacyCopy(url));
        });
      } else {
        copied(legacyCopy(url));
      }
    });

    ['click', 'auxclick', 'contextmenu', 'focusin', 'pointerdown'].forEach(function (type) {
      row.addEventListener(type, function () { refresh(row); }, true);
    });

    if (typeof navigator.share === 'function') {
      var text = row.dataset.shareLabel || 'Share';
      var native = button('wg-share-chip wg-share-native', '');
      native.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg><span></span>';
      native.querySelector('span').textContent = text;
      native.setAttribute('aria-label', text + ': ' + title);
      row.appendChild(native);
      row.classList.add('is-native');

      native.addEventListener('click', function () {
        var d = refresh(row);
        function failed(error) {
          if (error && error.name === 'AbortError') return;
          row.classList.remove('is-native');
          status.textContent = 'Could not open sharing. Choose another way to share.';
          var first = fallback.querySelector('a');
          if (first) first.focus();
        }
        try {
          Promise.resolve(navigator.share({ title: d.title, text: d.text, url: d.url })).catch(failed);
        } catch (error) {
          failed(error);
        }
      });
    }
  });

  function refreshAll() { rows.forEach(refresh); }
  if (premiereCard) premiereCard.addEventListener('wg-released', refreshAll);
  document.addEventListener('visibilitychange', refreshAll);
  window.addEventListener('pageshow', refreshAll);
})();
