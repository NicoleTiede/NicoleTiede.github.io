/* „Teilen“ für die Bilder fürs Handy (material.html), ein Button je Bild mit data-teilen="<pfad>".
   Die Buttons erscheinen nur, wenn das Gerät Dateien teilen kann (Handys, Safari, neuere Chrome-Versionen).
   Jedes Bild wird vorab geladen, sobald seine Zeile in die Nähe des sichtbaren Bereichs kommt: Browser erlauben
   das Teilen nur direkt nach dem Antippen, für ein Nachladen wäre es dann zu spät.
   Ohne Teilen-Funktion bleibt der Link „Bild öffnen“; Daten gehen dabei an keinen fremden Server. */
(function () {
  var buttons = document.querySelectorAll('[data-teilen]');
  if (!buttons.length || !navigator.canShare || !navigator.share || !window.fetch) return;
  try {
    if (!navigator.canShare({ files: [new File([''], 'probe.jpg', { type: 'image/jpeg' })] })) return;
  } catch (e) {
    return;
  }
  var text = 'Zumba® in Müllheim mit Nicole: https://nicoletiede.github.io/';

  Array.prototype.forEach.call(buttons, function (button) {
    var url = button.dataset.teilen;
    var name = url.split('/').pop();
    var file = null;
    var started = false;

    function load() {
      if (started) return;
      started = true;
      fetch(url)
        .then(function (response) { return response.ok ? response.blob() : Promise.reject(); })
        .then(function (blob) { file = new File([blob], name, { type: 'image/jpeg' }); })
        .catch(function () { started = false; });
    }

    button.hidden = false;
    if ('IntersectionObserver' in window) {
      var watch = new IntersectionObserver(function (entries) {
        if (entries.some(function (entry) { return entry.isIntersecting; })) {
          watch.disconnect();
          load();
        }
      }, { rootMargin: '400px 0px' });
      watch.observe(button.closest('tr') || button);
    } else {
      load();
    }

    button.addEventListener('click', function () {
      if (!file) {
        load();
        location.href = url;
        return;
      }
      navigator.share({ files: [file], text: text }).catch(function (error) {
        if (error && error.name !== 'AbortError') location.href = url;
      });
    });
  });
})();
