// Consent page for 019 OAuth (v2.4). It only shows the request and sends the browser on.
// It holds no secret and never receives a key or a password: sign-in happens at GitHub,
// and 019 checks the GitHub account itself. The sealed request arrives in the address
// fragment, which never reaches a server log, and is removed from the address bar at once.
(() => {
  // Never inside a frame: a framed page could trick the owner into approving another client.
  if (window.top !== window.self) { document.body.textContent = ''; return; }
  const API = 'https://vlbxamftdbtwkuloyxio.supabase.co/functions/v1/legalix-muse-019';
  const $ = id => document.getElementById(id);
  const request = new URLSearchParams(location.hash.slice(1)).get('request');
  history.replaceState(null, '', location.pathname);
  const say = (text, bad) => { $('status').textContent = text; $('status').className = bad ? 'error' : ''; };
  const leave = path => { $('approve').disabled = $('deny').disabled = true; say('מעביר…'); location.assign(API + path + '?request=' + encodeURIComponent(request)); };
  if (!request) { say('אין בקשת אישור. התחל מהיישום שמתחבר.', true); return; }
  fetch(API + '/authorize/info', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({request}), credentials: 'omit', referrerPolicy: 'no-referrer'})
    .then(r => r.ok ? r.json() : Promise.reject()).then(info => {
      $('client').textContent = info.client_name || 'ללא שם';
      $('host').textContent = info.redirect_host;
      $('ask').hidden = false; say('');
      $('approve').onclick = () => leave('/authorize/github');
      $('deny').onclick = () => leave('/authorize/deny');
    }).catch(() => say('הבקשה פגה או אינה תקינה. התחל מחדש מהיישום.', true));
})();
