(() => {
  const nav = document.querySelector('.reel-switch');
  const links = [...nav.querySelectorAll('a[data-reel]')];
  const reels = links.map(a => document.getElementById(a.dataset.reel));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const animate = el => {
    if (!reduced.matches && el.animate) {
      el.animate([{opacity:.45,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:230,easing:'ease-out'});
    }
  };
  const show = () => {
    const id = location.hash.slice(1);
    const index = Math.max(0, links.findIndex(a => a.dataset.reel === id));
    reels.forEach((reel,n) => {
      reel.hidden = index !== n;
      if (index === n) links[n].setAttribute('aria-current','true');
      else links[n].removeAttribute('aria-current');
    });
    return reels[index];
  };
  const activate = link => {
    if (location.hash !== link.hash) history.replaceState(history.state,'',link.hash);
    const reel = show();
    if (nav.getBoundingClientRect().top < 0) nav.scrollIntoView({block:'start',behavior:'instant'});
    animate(reel);
  };
  for (const [i,link] of links.entries()) {
    link.addEventListener('click', event => {
      if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      event.stopPropagation();
      activate(link);
    });
    link.addEventListener('keydown',event => {
      const n = links.length;
      const index = {ArrowLeft:(i+n-1)%n,ArrowRight:(i+1)%n,Home:0,End:n-1}[event.key];
      if (index === undefined) return;
      event.preventDefault();
      links[index].focus({preventScroll:true});
      activate(links[index]);
    });
  }
  for (const reel of reels) {
    const stage = reel.querySelector('.scene-stage');
    reel.querySelector('.scene-choices').hidden=false;
    const start = [...stage.children];
    const outcomes = reel.querySelectorAll('template[data-result]');
    stage.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button.hasAttribute('data-restart')) stage.replaceChildren(...start);
      else stage.replaceChildren(outcomes[Number(button.dataset.choice)].content.cloneNode(true));
      stage.querySelector('h3').focus({preventScroll:true});
      if (stage.getBoundingClientRect().top < -20) stage.scrollIntoView({block:'start',behavior:'instant'});
      animate(stage);
    });
  }
  window.addEventListener('hashchange',show);
  show();
})();
