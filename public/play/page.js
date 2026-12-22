// The sign-up page and the page after it. Without this script the form still works.
{
  const $ = (id) => document.getElementById(id), form = $('sign-up'), share = $('share');

  if (form) {
    // Where somebody comes from: /play?from=tiktok. Without that, the site that sent them.
    const named = new URLSearchParams(location.search).get('from') ?? '';
    let site = '';
    try {
      site = new URL(document.referrer).hostname.replace(/^www\./, '');
    } catch {
      /* they typed the address */
    }
    $('from').value = (named || (site === location.hostname ? '' : site) || 'unknown').slice(0, 40);

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const send = $('send'), problem = $('problem');
      if (send.getAttribute('aria-busy') === 'true') return;
      send.setAttribute('aria-busy', 'true');
      problem.hidden = true;
      try {
        // On the computer where the site is made, nothing is there to keep it.
        if (!['localhost', '127.0.0.1'].includes(location.hostname)) {
          const answer = await fetch('/play/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(form)).toString() });
          if (!answer.ok) throw Error(String(answer.status));
        }
        location.href = form.action;
      } catch {
        problem.textContent = 'That didn’t go through. Check your connection and try again.';
        problem.hidden = false;
        send.removeAttribute('aria-busy');
      }
    });
    // Back from the next page, the button has to work again.
    addEventListener('pageshow', () => $('send').removeAttribute('aria-busy'));
  }

  share?.addEventListener('click', async () => {
    const url = 'https://onewanko.com/play?from=friend';
    try {
      if (navigator.share) await navigator.share({ title: 'Onewanko', text: 'Want to play this with me?', url });
      else {
        await navigator.clipboard.writeText(url);
        $('shared').textContent = 'The link is copied.';
      }
    } catch (error) {
      if (error.name !== 'AbortError') $('shared').textContent = url;
    }
  });
}
