(() => {
  'use strict';
  const find = selector => document.querySelector(selector);
  const html = document.documentElement;
  const local = location.protocol === 'file:';
  html.classList.add('js');

  // The same files can be previewed directly, outside a web server.
  if (local) {
    const root = new URL(find('.doc') ? '../' : './', location.href);
    for (const link of document.querySelectorAll('a[href^="/"]')) {
      const url = new URL(link.getAttribute('href').slice(1), root);
      if (url.pathname.endsWith('/')) url.pathname += 'index.html';
      link.href = url.href;
    }
  }

  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const motion = find('#motion');
  const mast = find('.mast');
  const toggle = find('.menu-switch');
  const bar = find('.mast-bar');
  const camera = find('.camera');
  const sections = [...document.querySelectorAll('.chapter')];
  const navLinks = [...mast.querySelectorAll('nav a')];
  let paused = false;
  let still = false;
  let frame = 0;

  function updateView() {
    frame = 0;
    mast.classList.toggle('floating', scrollY > 18);
    if (!camera) return;
    const height = camera.parentElement.offsetHeight;
    if (!still && scrollY <= height + innerHeight) {
      const depth = Math.min(1, Math.max(0, scrollY / height));
      camera.style.transform = depth ? 'scale(' + (1 + depth * .085) + ')' : '';
    }
    const current = sections.find(section => {
      const rect = section.getBoundingClientRect();
      return rect.top <= innerHeight * .4 && rect.bottom > innerHeight * .4;
    });
    for (const link of navLinks) {
      const active = current && link.hash === '#' + current.id;
      if (active && !link.hasAttribute('aria-current')) link.setAttribute('aria-current', 'location');
      if (!active && link.hasAttribute('aria-current')) link.removeAttribute('aria-current');
    }
  }

  function scheduleView() {
    if (!frame) frame = requestAnimationFrame(updateView);
  }

  function updateMotion() {
    still = paused || reduce.matches;
    html.classList.toggle('still', still);
    motion.disabled = reduce.matches;
    motion.querySelector('span').textContent = reduce.matches ? 'Motion paused' : paused ? 'Resume motion' : 'Pause motion';
    if (still) {
      if (camera) camera.style.transform = '';
      document.querySelectorAll('.arrived').forEach(piece => piece.classList.remove('arrived'));
      for (const animation of document.getAnimations()) {
        if (Number.isFinite(animation.effect?.getTiming().iterations)) animation.finish();
      }
    }
    scheduleView();
  }
  motion.hidden = false;
  motion.addEventListener('click', () => {
    paused = !paused;
    updateMotion();
  });
  reduce.addEventListener('change', updateMotion);
  updateMotion();
  window.addEventListener('scroll', scheduleView, { passive: true });
  window.addEventListener('resize', scheduleView);
  window.addEventListener('pageshow', scheduleView);

  function menu(open) {
    mast.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    document.querySelectorAll('main, footer, .skip').forEach(el => { el.inert = open; });
    if (open) {
      bar.setAttribute('role', 'dialog');
      bar.setAttribute('aria-modal', 'true');
      bar.setAttribute('aria-label', 'Site menu');
      navLinks[0].focus({ preventScroll: true });
    } else {
      bar.removeAttribute('role');
      bar.removeAttribute('aria-modal');
      bar.removeAttribute('aria-label');
    }
  }
  toggle.hidden = false;
  toggle.addEventListener('click', () => menu(!mast.classList.contains('open')));
  mast.addEventListener('click', event => {
    if (mast.classList.contains('open') && (event.target === mast || event.target.closest('a'))) menu(false);
  });
  window.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mast.classList.contains('open')) {
      menu(false);
      toggle.focus({ preventScroll: true });
    }
  });
  matchMedia('(max-width: 980px)').addEventListener('change', () => menu(false));
  window.addEventListener('pagehide', () => menu(false));

  if (!camera) return;

  // Give the game pieces a single entrance. All content starts visible.
  if ('IntersectionObserver' in window) {
    const arrival = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        arrival.unobserve(entry.target);
        if (still) continue;
        entry.target.classList.add('arrived');
        entry.target.addEventListener('animationend', () => entry.target.classList.remove('arrived'), { once: true });
      }
    }, { threshold: .18 });
    document.querySelectorAll('.plotter, .screen, .lineup img, .partier, .faq-intro img')
      .forEach(piece => arrival.observe(piece));
  }

  // Keep each link's direct MP4 fallback for modified clicks and older browsers.
  const cinema = find('#cinema');
  const film = cinema.querySelector('video');
  if (local) {
    const copy = find('#preview-captions').textContent;
    film.querySelector('track').src = URL.createObjectURL(new Blob([copy], { type: 'text/vtt' }));
  }
  if (cinema.showModal) {
    let opener;
    for (const link of document.querySelectorAll('[data-watch]')) {
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        opener = link;
        cinema.showModal();
        film.play().catch(error => {
          if (error.name === 'NotSupportedError') find('.video-direct').hidden = false;
        });
      });
    }
    cinema.addEventListener('click', event => {
      if (event.target === cinema) cinema.close();
    });
    cinema.addEventListener('close', () => {
      film.pause();
      if (film.readyState) film.currentTime = 0;
      opener?.focus({ preventScroll: true });
    });
  }

  // No sound requests before an explicit opt-in. Nothing is stored across visits.
  const sound = find('.sound');
  const clips = new Map();
  function play(name, volume = .36) {
    if (sound.getAttribute('aria-pressed') !== 'true' || document.hidden) return;
    if (!clips.has(name)) clips.set(name, new Audio('assets/sound/' + name + '.mp3'));
    const clip = clips.get(name);
    clip.currentTime = 0;
    clip.volume = volume;
    clip.play().catch(() => {});
  }
  const quiet = () => clips.forEach(clip => clip.pause());
  sound.hidden = false;
  sound.addEventListener('click', () => {
    const on = sound.getAttribute('aria-pressed') === 'false';
    sound.setAttribute('aria-pressed', String(on));
    sound.querySelector('span').textContent = on ? 'Sound on' : 'Sound off';
    if (on) play('clack');
    else quiet();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      quiet();
      film.pause();
    }
  });

  // Only the gold block slides. Its travel and the speed threshold are
  // fractions of a block width, so the same gesture works on any screen.
  function setupTower() {
    const table = find('.tabletop');
    const block = find('.handle');
    const label = find('.inscription');
    const invitation = [...label.childNodes];
    const upper = find('.upper');
    const result = find('.pull-result');
    const prizes = [
      ['Go again!', 'Pull one more block.'],
      ['Reverse', 'Play goes the other way round.'],
      ['Safe!', 'A shield saves you once.'],
      ['Steal', 'Take 2 points from a player.']
    ];
    let turn = 0;
    let pull;
    let wobble;
    let keyFrame;
    let resetTimer;

    function slide(fraction) {
      block.style.transform = 'translateX(' + (7 + Math.min(1, Math.max(0, fraction)) * 44) + '%)';
    }

    function reset() {
      clearTimeout(resetTimer);
      cancelAnimationFrame(keyFrame);
      wobble?.cancel();
      pull = null;
      table.classList.remove('alarm', 'moving', 'pulled');
      block.style.transform = '';
      label.replaceChildren(...invitation);
    }

    function start(id, x) {
      reset();
      pull = { id, x, start: performance.now(), width: block.offsetWidth };
      table.classList.add('moving');
      play('scrape', .25);
    }

    function jolt() {
      if (table.classList.contains('alarm')) return;
      table.classList.add('alarm');
      play('creak');
      if (!still) {
        wobble = upper.animate(
          [0, 9, -6.5, 4.5, -2.7, 1.3, -.45, 0].map(angle => ({
            transform: 'translateX(' + angle * .54 + '%) rotate(' + angle + 'deg)',
            easing: 'ease-in-out'
          })), 1050
        );
      }
    }

    function drag(event) {
      if (pull?.id !== event.pointerId) return;
      const distance = (event.clientX - pull.x) / pull.width;
      const seconds = (performance.now() - pull.start) / 1000;
      if (distance > .07 && distance > seconds * .76) jolt();
      slide(distance / .44);
    }

    function reveal() {
      cancelAnimationFrame(keyFrame);
      if (performance.now() - pull.start < 240) jolt();
      const [name, description] = prizes[turn++ % prizes.length];
      pull = null;
      table.classList.remove('moving');
      table.classList.add('pulled');
      slide(1);
      label.textContent = name;
      result.textContent = name + ' · ' + description;
      play(name === 'Go again!' ? 'combo' : 'clack');
      resetTimer = setTimeout(reset, 3300);
    }

    function hold() {
      const progress = (performance.now() - pull.start) / 1200;
      if (!still) slide(progress);
      if (progress >= 1) label.textContent = 'Let go';
      else keyFrame = requestAnimationFrame(hold);
    }

    block.disabled = false;
    find('#pull-help').hidden = result.hidden = false;
    block.addEventListener('pointerdown', event => {
      if (pull || !event.isPrimary || event.button !== 0) return;
      block.setPointerCapture(event.pointerId);
      start(event.pointerId, event.clientX);
    });
    block.addEventListener('pointermove', drag);
    block.addEventListener('pointerup', event => {
      if (pull?.id !== event.pointerId) return;
      drag(event);
      reveal();
    });
    block.addEventListener('lostpointercapture', event => {
      if (pull?.id === event.pointerId) reset();
    });
    block.addEventListener('keydown', event => {
      if (event.key !== ' ' && event.key !== 'Enter') return;
      event.preventDefault();
      if (event.repeat || pull) return;
      start(event.key, 0);
      hold();
    });
    block.addEventListener('keyup', event => {
      if (pull?.id !== event.key) return;
      event.preventDefault();
      reveal();
    });
    // Assistive technology can activate the button without pointer or key events.
    block.addEventListener('click', event => {
      if (!pull && !event.detail && !event.pointerType) {
        start('click', 0);
        reveal();
      }
    });
    function cancel() {
      if (pull) reset();
    }
    block.addEventListener('blur', cancel);
    window.addEventListener('blur', cancel);
  }

  function setupStrip() {
    const strip = find('#lineup');
    const tiles = [...strip.children];
    const previous = find('.previous');
    const next = find('.next');
    const count = find('.count');
    const status = find('.strip-status');
    let step, shown, last;
    let position = 0;
    let settling;

    function update(index) {
      position = index;
      const visible = tiles.slice(index, index + shown);
      const range = shown === 1 ? String(index + 1) : (index + 1) + '–' + (index + shown);
      count.textContent = range + ' / ' + tiles.length;
      previous.setAttribute('aria-disabled', String(index === 0));
      next.setAttribute('aria-disabled', String(index === last));
      status.textContent = visible.map(tile => tile.querySelector('h3').textContent).join(', ');
    }
    function go(index, animate = true) {
      update(Math.min(Math.max(0, index), last));
      strip.scrollTo({ left: position * step, behavior: animate && !still ? 'smooth' : 'instant' });
    }
    function measure() {
      step = tiles[1].getBoundingClientRect().left - tiles[0].getBoundingClientRect().left;
      shown = Math.round(strip.clientWidth / step);
      last = tiles.length - shown;
      go(position, false);
    }

    find('.strip-controls').hidden = false;
    previous.addEventListener('click', () => go(position - 1));
    next.addEventListener('click', () => go(position + 1));
    strip.addEventListener('keydown', event => {
      const target = { ArrowLeft: position - 1, ArrowRight: position + 1, Home: 0, End: last }[event.key];
      if (target === undefined) return;
      event.preventDefault();
      go(target);
    });
    strip.addEventListener('scroll', () => {
      clearTimeout(settling);
      settling = setTimeout(() => {
        const index = Math.round(strip.scrollLeft / step);
        if (index !== position) update(Math.min(last, Math.max(index, 0)));
      }, 100);
    }, { passive: true });
    measure();
    new ResizeObserver(measure).observe(strip);
  }

  function setupCards() {
    const flip = find('.flip');
    const card = find('.card');
    const prompt = find('.prompt');
    const [type, text, set] = prompt.children;
    const samples = [
      [type.textContent, text.textContent, set.textContent],
      ['Dare', 'Make everyone laugh in 10 seconds.', 'Family'],
      ['Truth', 'What is your most useless talent?', 'Party'],
      ['Dare', 'Talk in a robot voice until your next turn.', 'Friends'],
      ['Truth', 'What was your favourite toy as a kid?', 'Family'],
      ['Dare', 'Act like a cat until your next turn.', 'Party']
    ];
    let index = 0;
    let busy = false;
    async function turn(from, to, easing) {
      const keyframes = [from, to].map(angle => ({ transform: 'perspective(1000px) rotateY(' + angle + 'deg)' }));
      await card.animate(keyframes, { duration: 175, easing }).finished;
    }

    flip.hidden = false;
    flip.addEventListener('click', async () => {
      if (busy) return;
      busy = true;
      play('card');
      if (!still) await turn(0, 90, 'cubic-bezier(.45, 0, .75, .55)');
      index = (index + 1) % samples.length;
      [type.textContent, text.textContent, set.textContent] = samples[index];
      if (!still) await turn(-90, 0, 'ease-out');
      busy = false;
    });
  }

  // A phone and its mode share a radio. Keep the fan in place on touch
  // screens when the corresponding text is further down the page.
  document.querySelectorAll('.fan label').forEach(phone => {
    phone.addEventListener('click', event => {
      event.preventDefault();
      phone.control.click();
    });
  });

  setupTower();
  setupStrip();
  setupCards();
})();
