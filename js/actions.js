/* Book, forward and copy: the three things a recruiter does next.
   Nothing here loads or runs until someone uses it, and every button still works as a plain link. */
(function () {
  const $ = (s) => document.querySelector(s);
  const EMAIL = 'aadityaverma1998@gmail.com', SITE = 'https://aadityav.in';
  const CAL = { link: 'aaditya-verma-bpzpou/intro', origin: 'https://app.cal.com' };
  const pause = () => dispatchEvent(new Event('film:pause'));

  /* ---------- toast ---------- */
  const toast = $('#toast'); let tt = 0;
  function say(text) { toast.textContent = text; toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('on'), 2600); }
  async function copy(text) { try { await navigator.clipboard.writeText(text); return true; } catch (e) { return false; } }

  /* ---------- book: Cal.com's calendar over the page, loaded on first use ---------- */
  let cal = null;
  function loadCal() {
    if (cal) return cal;
    cal = new Promise((ok, no) => {
      // Cal.com's own queueing stub, so calls made before its script arrives are kept
      const p = (a, ar) => a.q.push(ar);
      window.Cal = window.Cal || function () {
        const c = window.Cal, ar = arguments;
        if (ar[0] === 'init') { const api = function () { p(api, arguments); }; api.q = []; c.ns[ar[1]] = c.ns[ar[1]] || api; p(c.ns[ar[1]], ar); p(c, ['initNamespace', ar[1]]); return; }
        p(c, ar);
      };
      window.Cal.ns = window.Cal.ns || {}; window.Cal.q = window.Cal.q || []; window.Cal.loaded = true;
      const s = document.createElement('script'); s.src = CAL.origin + '/embed/embed.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s);
      window.Cal('init', 'intro', { origin: CAL.origin });
      window.Cal.ns.intro('ui', { theme: 'light', cssVarsPerTheme: { light: { 'cal-brand': '#141311' } }, layout: 'month_view' });
    });
    cal.catch(() => { cal = null; });
    return cal;
  }
  document.querySelectorAll('[data-book]').forEach((a) => {
    a.addEventListener('pointerenter', () => { loadCal().catch(() => {}); }, { once: true });
    a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault(); pause(); a.classList.add('busy');
      const done = () => a.classList.remove('busy');
      loadCal().then(() => { window.Cal.ns.intro('modal', { calLink: CAL.link, config: { layout: 'month_view', theme: 'light' } }); setTimeout(done, 1200); },
        () => { done(); location.href = a.href; }); // blocked or offline: go to the booking page itself
    });
  });

  /* ---------- email: opens the mail app and copies the address, since many work laptops have no mail app ---------- */
  document.querySelectorAll('[data-email]').forEach((a) => a.addEventListener('click', () => { copy(EMAIL).then((ok) => say(ok ? 'Email address copied' : EMAIL)); }));

  /* ---------- forward ---------- */
  const dlg = $('#fwd'), text = $('#fwd-msg').textContent.trim();
  $('#fwd-mail').href = 'mailto:?subject=' + encodeURIComponent('Worth a look: Aaditya Verma, Expert Engineer') + '&body=' + encodeURIComponent(text + '\n\n' + SITE);
  $('#forward').addEventListener('click', async () => {
    pause();
    if (navigator.share && matchMedia('(pointer: coarse)').matches) {
      try { await navigator.share({ title: 'Aaditya Verma, Expert Engineer', text, url: SITE }); return; } catch (e) { if (e.name === 'AbortError') return; }
    }
    dlg.showModal();
  });
  $('#fwd-copy').addEventListener('click', async () => {
    if (await copy(text + '\n\n' + SITE)) { dlg.close(); say('Message copied'); }
    else { const r = document.createRange(); r.selectNodeContents($('#fwd-msg')); getSelection().removeAllRanges(); getSelection().addRange(r); }
  });
  $('#fwd-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
})();
