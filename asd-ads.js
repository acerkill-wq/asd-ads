/* АСД Директ Адвордс переехал на свой сервер (29.12.2026). Этот файл только подключает его с нового адреса. */
(function () {
  var old = document.currentScript || document.querySelector('script[data-api]');
  if (!old) return;
  var s = document.createElement('script');
  for (var i = 0; i < old.attributes.length; i++) {
    var a = old.attributes[i];
    if (/^data-/.test(a.name)) s.setAttribute(a.name, a.value);
  }
  s.src = 'https://promo.195-133-196-11.sslip.io/asd-ads.js';
  document.head.appendChild(s);
})();
