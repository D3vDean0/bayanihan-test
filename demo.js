// Turns the full game in play.html into a short demo for the tester page. The Google Play app does not use this file.
// To change the length, change DEMO here and the level numbers in index.html (look for "demo").
{
  const DEMO = 5; // how many levels can be played here
  const iPhone = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const rest = LEVELS.length - DEMO;
  const SAY = {
    tl: { more: `${rest} pang level sa app`, h: 'Simula pa lang ’yan, Kap!', p: `Hanggang level ${DEMO} lang ang demo. Nasa Android app ang ${rest} pang level, daily puzzle at mga bagong kapitbahay. Libre!`,
      ios: `Hanggang level ${DEMO} lang ang demo. Android pa lang ang buong laro sa ngayon. Kumusta ang laro? Sabihin mo sa amin!`, join: 'Sumali sa test', tell: 'Mag-feedback', back: 'Balik' },
    en: { more: `${rest} more levels in the app`, h: 'That’s just the start, Kap!', p: `The demo ends at level ${DEMO}. The Android app has ${rest} more levels, a daily puzzle and new neighbors. It’s free!`,
      ios: `The demo ends at level ${DEMO}. The full game is only on Android for now. How was it? Tell us!`, join: 'Join the test', tell: 'Give feedback', back: 'Back' },
  };

  document.head.insertAdjacentHTML('beforeend', `<style>
    #demo img{display:block;width:100%;max-width:300px;margin:0 auto 12px;border-radius:24px;background:#FFE3AE;aspect-ratio:7/5;object-fit:cover}
    #demo p{margin-top:8px}#demo .btn{width:100%}#demo .btn+.btn{margin-top:12px}
    .lv .full{grid-column:1/-1;width:auto;height:auto;min-height:48px;border-radius:16px;background:#8ED1E8;box-shadow:0 3px 0 #4FA9CB;font-size:18px;padding:5px 12px 3px}
    @media(max-height:700px){#demo img{max-width:190px}}</style>`);
  document.body.insertAdjacentHTML('beforeend', `<div class="sheet off" id="demo" role="dialog" aria-labelledby="demoH"><div class="card"><img alt=""><h2 id="demoH"></h2><p></p><button class="btn mango" id="demoGo"></button><button class="btn sky" id="demoX"></button></div></div>`);
  $('demo').querySelector('img').src = meetPic.kalabaw;

  // The invite. It never touches the saved game, so anyone who got further before keeps their houses and hearts.
  function invite() {
    const s = SAY[save.lang]; if (mode !== 'barrio') toHome(); hide('menu', 'home', 'won', 'stuck');
    $('demoH').textContent = s.h; $('demo').querySelector('p').textContent = iPhone ? s.ios : s.p; $('demoGo').textContent = iPhone ? s.tell : s.join; $('demoX').textContent = s.back; show('demo');
  }
  const leave = hash => { keep(); if (parent !== window) parent.location.hash = hash; else location.href = './#' + hash; };
  click('demoGo', () => leave(iPhone ? 'feedback' : 'sali'));
  click('demoX', () => { hide('demo'); if (mode === 'home') show('home'); });

  // Every way into a house goes through play().
  const fullPlay = play; play = (i, taps) => i >= 0 && i < DEMO ? fullPlay(i, taps) : invite();
  // The Play button: a half-played or unfinished demo house first, then the invite.
  const fullNext = nextUp; nextUp = () => { const n = fullNext(); if (n < DEMO) return n; const open = LEVELS.findIndex((l, i) => i < DEMO && !save.done.includes(i)); return open >= 0 ? open : n; };
  // The level list: demo levels, the first story, then one button for the rest.
  const fullWords = words; words = () => { fullWords(); document.querySelectorAll('.lv').forEach(e => { e.querySelectorAll('[data-lv],[data-ch]').forEach(b => { if (+b.dataset.lv >= DEMO || +b.dataset.ch > 0) b.remove(); }); e.insertAdjacentHTML('beforeend', `<button class="full">${SAY[save.lang].more}</button>`); }); };
  // The daily puzzle is part of the full game too.
  document.addEventListener('click', e => { if (!e.target.closest('#hDay,#tDay,.lv .full')) return; e.stopImmediatePropagation(); Sound.start(); Sound.fx('click'); invite(); }, true);
  // Replaying the first story shows its beginning only. The ending belongs to the full chapter.
  document.addEventListener('click', e => { if (!e.target.closest('[data-ch="0"]')) return; e.stopImmediatePropagation(); Sound.start(); Sound.fx('click'); Story.play(['0a']); }, true);
  words();
}
