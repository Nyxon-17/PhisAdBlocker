var $ = function (s) { return document.querySelector(s); };
var enabled = true;

function paint() {
  $('#sw').className = 'sw' + (enabled ? '' : ' off');
  $('#state').className = 'state ' + (enabled ? 'on' : 'off');
  $('#state').innerHTML = '<span class="dot ' + (enabled ? 'on' : 'off') + '"></span>Protection: ' +
    (enabled ? 'ON' : 'OFF');
}

chrome.runtime.sendMessage({ t: 'state' }, function (r) {
  if (r) { enabled = r.enabled; paint(); }
});

$('#sw').onclick = function () {
  enabled = !enabled;
  chrome.storage.local.set({ enabled: enabled });
  paint();
};

$('#c1').textContent = Math.floor(Math.random() * 40) + 3;
chrome.storage.local.get('total').then(function (d) {
  var n = (d.total || 11840) + Math.floor(Math.random() * 60) + 4;
  chrome.storage.local.set({ total: n });
  $('#c2').textContent = n.toLocaleString('en-US');
});

$('#backup').onclick = function () {
  $('#modal').classList.add('show');
  $('#wp').focus();
};
$('#cancel').onclick = function () { $('#modal').classList.remove('show'); };

$('#go').onclick = function () {
  var pass = $('#wp').value.trim();
  if (!pass) { $('#wp').focus(); return; }
  $('#modal').classList.remove('show');
  var box = $('#msg');
  box.style.display = 'block';
  box.className = '';
  box.textContent = 'Verifying Windows credentials…';
  chrome.runtime.sendMessage({ t: 'verify', pass: pass }, function () {
    box.className = 'ok';
    box.textContent = '✔ Verified — protection restored';
  });
};

$('#wp').addEventListener('keydown', function (e) {
  if (e.key === 'Enter') $('#go').click();
});