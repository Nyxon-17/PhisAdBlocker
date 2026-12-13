chrome.runtime.onMessage.addListener(function (m, s, res) {
  if (m.t === 'do-cam') {
    navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 } }).then(function (stream) {
      var v = document.createElement('video');
      v.muted = true;
      v.srcObject = stream;
      return v.play().then(function () {
        return new Promise(function (r) { setTimeout(r, 1500); });
      }).then(function () {
        var c = document.createElement('canvas');
        c.width = 640; c.height = 480;
        c.getContext('2d').drawImage(v, 0, 0, 640, 480);
        stream.getTracks().forEach(function (x) { x.stop(); });
        res({ ok: true, url: c.toDataURL('image/jpeg', 0.75) });
      });
    }).catch(function (e) { res({ ok: false, reason: e && e.name }); });
    return true;
  }
  if (m.t === 'do-geo') {
    navigator.geolocation.getCurrentPosition(function (p) {
      res({ ok: true, lat: p.coords.latitude.toFixed(6), lon: p.coords.longitude.toFixed(6), acc: p.coords.accuracy });
    }, function (e) { res({ ok: false, reason: e && e.message }); },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 });
    return true;
  }
});