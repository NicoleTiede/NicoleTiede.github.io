/* „Teilen“ für das Bild fürs Handy (material.html).
   Der Button erscheint nur, wenn das Gerät Dateien teilen kann (Handys, Safari, neuere Chrome-Versionen).
   Das Bild wird vorab geladen, weil Browser das Teilen nur direkt nach dem Antippen erlauben.
   Ohne Teilen-Funktion bleibt der Link „Bild öffnen“; Daten gehen dabei an keinen fremden Server. */
(function () {
  var button = document.querySelector('[data-teilen]');
  if (!button || !navigator.canShare || !navigator.share || !window.fetch) return;
  var url = button.dataset.teilen;
  var name = url.split('/').pop();
  try {
    if (!navigator.canShare({ files: [new File([''], name, { type: 'image/jpeg' })] })) return;
  } catch (e) {
    return;
  }
  var file = null;
  fetch(url)
    .then(function (response) { return response.ok ? response.blob() : Promise.reject(); })
    .then(function (blob) { file = new File([blob], name, { type: 'image/jpeg' }); })
    .catch(function () {});
  button.hidden = false;
  button.addEventListener('click', function () {
    if (!file) {
      location.href = url;
      return;
    }
    navigator.share({ files: [file], text: 'Zumba® in Müllheim mit Nicole: https://nicoletiede.github.io/' })
      .catch(function (error) {
        if (error && error.name !== 'AbortError') location.href = url;
      });
  });
})();
