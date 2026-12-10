/* Paid ladder shared by the library home page and the research note.
   The AI-native audit goes through /api/pay. That sends people to the
   15-minute call unless AUDIT_PAY_URL (a Stripe link) is set.
   Calls go to the 15-minute slot. UTMs identify the page and the tier. */
(function () {
  var CAL = 'https://cal.com/precious-studio/15min';

  function q(tier, medium) {
    return new URLSearchParams({
      utm_source: 'sloppatterns',
      utm_medium: medium === 'research' ? 'research' : 'home',
      utm_campaign: 'launch',
      utm_content: tier,
      tier: tier
    }).toString();
  }
  function cal(tier, medium) { return CAL + '?' + q(tier, medium); }
  function pay(tier, medium) { return '/api/pay?' + q(tier, medium); }

  window.trackOffer = window.trackOffer || function () {};


  window.renderOffer = function (medium) {
    var m = medium === 'research' ? 'research' : 'home';
    return '<section class="maker" id="review">'
      + '<div class="who" id="who">'
      + '<p class="who-k">Who made this</p>'
      + '<p class="who-name"><b>Pavithra Lamahewa</b>, Co-founder and UX Director at <a href="https://precious.studio/" target="_blank" rel="noopener">Precious Studio</a>. 13 years designing products.</p>'
      + '<p class="who-body">Slop Patterns is built from 4,725 archived Show HN launch pages, 1,248 top Product Hunt launches and 575 documented patterns, each with its sources. The nine rules counted in the research were checked by hand before anything was counted.</p>'
      + '<p class="who-links"><a href="/#p0" data-go="p0">How the library is made</a><a href="/research/the-same-page#audit">Research method</a><a href="https://www.linkedin.com/in/pavithralamahewa/" target="_blank" rel="noopener">LinkedIn</a><a href="https://precious.studio/" target="_blank" rel="noopener">precious.studio</a></p>'
      + '</div>'
      + '<h2 class="maker-h">Audits and design help from Precious Studio</h2>'
      + '<div class="offers">'
      + row('AI-native audit', '$2,500 · one week',
          'For teams that build with Claude, Cursor or Lovable. In one week we audit your product and how your team builds with AI, then show what to set up so it builds right: the design system in your code, the rules your AI follows, and the process around it. You get a ranked fix list, a 30-day plan and a fixed price for the setup. The $2,500 comes off the setup if you start within 60 days. If it isn\'t worth it, you get a full refund.',
          '<a class="of-btn" data-cta="audit" href="' + pay('audit', m) + '">Book a 15-minute call</a>')
      + row('Design subscription', 'from $7,500/mo',
          'A dedicated senior designer from Precious Studio on your product, without hiring or a long commitment. The same named person every month, inside your tools. <button type="button" class="of-more" data-offer="more" aria-expanded="false">How it works</button>',
          '<a class="of-btn ghost" data-cta="subscription" href="' + cal('subscription', m) + '">Book a 15-minute call</a>',
          how())
      + row('Newsletter', 'Free · monthly',
          'Not ready yet? One email a month: the AI tells we saw most, and how to fix them.',
          '<button type="button" class="of-btn ghost" data-offer="news" aria-expanded="false">Subscribe</button>',
          '<form class="of-form of-news" hidden novalidate>'
            + '<label>Email<input name="email" type="email" required placeholder="you@company.com" autocomplete="email"></label>'
            + '<input name="website" type="text" tabindex="-1" autocomplete="off" class="of-hp" aria-hidden="true">'
            + '<div class="of-send"><button type="submit" class="of-btn">Subscribe</button><p class="of-note" role="status"></p></div>'
          + '</form>')
      + '</div>'
      + '<p class="of-more-studio">Need a page or flow redesigned? <a href="https://precious.studio/" target="_blank" rel="noopener">Precious Studio</a> also redesigns single pages and key flows.</p>'
      + '</section>';
  };

  function row(name, price, what, act, extra) {
    return '<div class="of-row"><div class="of-name"><b>' + name + '</b><span class="of-price">' + price + '</span></div>'
      + '<p class="of-what">' + what + '</p><div class="of-act">' + act + '</div>' + (extra || '') + '</div>';
  }

  function how() {
    return '<div class="of-sub" hidden>'
      + '<div class="of-lanes">'
      + '<div><b>1 lane</b><span>One active request at a time. When it ships, the next one starts.</span></div>'
      + '<div><b>2 lanes</b><span>Two requests moving in parallel, for teams shipping on more than one front.</span></div>'
      + '</div>'
      + '<ul class="of-facts">'
      + '<li><b>Specialists included.</b> Motion and illustration join on demand and share your lanes.</li>'
      + '<li><b>Month to month.</b> Pause or cancel any time.</li>'
      + '<li><b>Instead of hiring.</b> No recruiting, no ramp. Senior design from the first week.</li>'
      + '</ul>'
      + '<ol class="of-steps">'
      + '<li>Book a call. We talk through what you are building.</li>'
      + '<li>You get a shared request board.</li>'
      + '<li>Your first request starts within days.</li>'
      + '<li>Updates come async, so your team keeps moving.</li>'
      + '</ol>'
      + '<p class="of-fits"><span>Good fits:</span> product UI, dashboards, landing pages, design systems, brand and key pages, ongoing feature design. <span class="of-proof">4.9 / 5 on Clutch · 15 reviews</span></p>'
      + '</div>';
  }

  document.addEventListener('click', function (e) {
    var score = e.target.closest && e.target.closest('a[href="/score"], a[href^="/score?"], a[href^="/score#"]');
    if (score) window.trackOffer('outbound_score');

    var cta = e.target.closest && e.target.closest('[data-cta]');
    if (cta) {
      var name = { audit: 'cta_audit', review: 'cta_review', feelpack: 'cta_feelpack', subscription: 'cta_subscription' }[cta.getAttribute('data-cta')];
      if (name) window.trackOffer(name);
    }

    var ask = e.target.closest && e.target.closest('[data-offer="news"]');
    if (ask) {
      e.preventDefault();
      var form = ask.closest('.of-row').querySelector('.of-form');
      var open = form.hasAttribute('hidden');
      if (open) { form.removeAttribute('hidden'); ask.textContent = 'Close'; var em = form.querySelector('[name=email]'); if (em) em.focus(); }
      else { form.setAttribute('hidden', ''); ask.textContent = 'Subscribe'; }
      ask.setAttribute('aria-expanded', open ? 'true' : 'false');
      return;
    }

    var more = e.target.closest && e.target.closest('[data-offer="more"]');
    if (more) {
      e.preventDefault();
      var sub = more.closest('.of-row').querySelector('.of-sub');
      var open = sub.hasAttribute('hidden');
      if (open) sub.removeAttribute('hidden'); else sub.setAttribute('hidden', '');
      more.textContent = open ? 'Less' : 'How it works';
      more.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
  });

  document.addEventListener('submit', function (e) {
    var f = e.target.closest ? e.target.closest('.of-news') : null;
    if (!f) return;
    e.preventDefault();
    var note = f.querySelector('.of-note');
    var btn = f.querySelector('button[type="submit"]');
    var email = (f.querySelector('[name=email]').value || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      note.textContent = 'That does not look like an email address.'; note.className = 'of-note err'; return;
    }
    btn.disabled = true;
    note.className = 'of-note';
    note.textContent = 'Sending…';
    fetch('/api/subscribe', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email: email, website: f.querySelector('[name=website]').value })
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; });
    }).then(function (x) {
      btn.disabled = false;
      if (x.ok) {
        f.setAttribute('hidden', '');
        f.parentNode.querySelector('.of-act').innerHTML = '<span class="of-ok">Check your inbox. One click to confirm.</span>';
        window.trackOffer('newsletter_signup');
        return;
      }
      note.className = 'of-note err';
      note.textContent = (x.j && x.j.error) || 'That did not go through. Try again in a minute.';
    }).catch(function () {
      btn.disabled = false;
      note.className = 'of-note err';
      note.textContent = 'That did not go through. Try again in a minute.';
    });
  });
})();
