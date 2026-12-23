(() => {
  const find = selector => document.querySelector(selector);
  const dialog = find('#arrival');
  if (!dialog.showModal) return;

  const deck = find('.deck');
  const card = find('.identity');
  const flip = find('#flip');
  const motion = find('#motion');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let bootTimer, turnTimer, frame;
  let moving = !reduced.matches;

  function turn(back) {
    clearTimeout(turnTimer);
    card.classList.toggle('turned', back);
    flip.setAttribute('aria-pressed', String(back));
    card.setAttribute('aria-label', back
      ? 'Back of card with QR code for sayeh-1337.github.io. Open portfolio'
      : 'Muhammad El-Sayeh, AI and cybersecurity engineering leader. Open portfolio');
    deck.removeAttribute('style');
  }

  function present() {
    dialog.classList.remove('boot');
    card.focus({preventScroll:true});
    if (moving) turnTimer = setTimeout(() => turn(true), 3250);
  }

  function openCard(splash) {
    turn(false);
    dialog.classList.toggle('boot', splash);
    dialog.showModal();
    if (splash) {
      find('#bypass').focus();
      bootTimer = setTimeout(present, 1650);
    } else present();
  }

  function enter() {
    clearTimeout(bootTimer);
    clearTimeout(turnTimer);
    dialog.close();
  }

  flip.onclick = () => turn(!card.classList.contains('turned'));
  card.onclick = find('#enter').onclick = find('#bypass').onclick = enter;
  dialog.oncancel = event => { event.preventDefault(); enter(); };
  find('#replay').onclick = () => openCard(false);
  window.addEventListener('hashchange', () => { if (dialog.open) enter(); });
  deck.onpointermove = event => {
    if (!moving || event.pointerType !== 'mouse' || card.classList.contains('turned')) return;
    const box = deck.getBoundingClientRect();
    deck.style.setProperty('--pitch', (0.5 - (event.clientY-box.y)/box.height)*13+'deg');
    deck.style.setProperty('--yaw', ((event.clientX-box.x)/box.width-0.5)*18+'deg');
  };
  deck.onpointerleave = () => deck.removeAttribute('style');

  // Project orbital paths through a perspective camera. Cache the stars between frames.
  const canvas = find('#orbit');
  const ctx = canvas.getContext('2d');
  const stars = Array.from({length:145}, () => [Math.random(),Math.random(),Math.random()]);
  let w, h, last = 0;
  function resize() {
    const ratio = Math.min(devicePixelRatio,1.5);
    w = innerWidth;
    h = innerHeight;
    canvas.width = w*ratio;
    canvas.height = h*ratio;
    ctx?.setTransform(ratio,0,0,ratio,0,0);
  }
  window.addEventListener('resize',resize);
  resize();

  function draw(now) {
    frame = requestAnimationFrame(draw);
    if (now-last < 33) return;
    last = now;
    const t = now/1000;
    ctx.clearRect(0,0,w,h);
    ctx.fillStyle = '#8fefff';
    for (const [x,y,z] of stars) {
      ctx.globalAlpha = .2+.65*z;
      ctx.fillRect(x*w, (y*h+h-(t*(6+13*z)+scrollY*z*.15)%h)%h,1.8*z+.6,1.8*z+.6);
    }
    const radius = Math.min(w*.53,h*.54);
    for (let j=0;j<6;j++) {
      const tilt = .46+j*.22;
      const angle = t*.07+j*.61;
      const a = Math.cos(angle), b = Math.sin(angle);
      const orbit = radius*(.88+j*.055);
      ctx.beginPath();
      ctx.strokeStyle = j%2 ? '#3987ff' : '#2fe8dc';
      ctx.globalAlpha = dialog.open ? .29 : .48;
      let px, py;
      for (let i=0;i<=128;i++) {
        const phase = i*Math.PI/64 + t*(.23+j*.042);
        const x = Math.cos(phase);
        const y = Math.sin(phase)*Math.cos(tilt);
        const z = Math.sin(phase)*Math.sin(tilt);
        const scale = orbit/(1-z*.29);
        px = w*(dialog.open ? .5 : .82) + (x*a-y*b)*scale;
        py = h*.48 + (x*b+y*a)*scale;
        ctx.lineTo(px,py);
      }
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(px,py,3,0,Math.PI*2);
      ctx.globalAlpha = .92;
      ctx.fill();
    }
  }

  function setMotion(enabled) {
    moving = enabled;
    document.documentElement.classList.toggle('moving',moving);
    motion.textContent = moving ? 'Pause motion' : 'Enable motion';
    cancelAnimationFrame(frame);
    if (moving && ctx) frame = requestAnimationFrame(draw);
    else {
      ctx?.clearRect(0,0,w,h);
      clearTimeout(turnTimer);
      deck.removeAttribute('style');
      if (dialog.classList.contains('boot') && dialog.open) enter();
    }
  }
  motion.onclick = () => setMotion(!moving);
  reduced.addEventListener('change', () => setMotion(!reduced.matches));
  find('.effects').hidden = false;
  setMotion(moving);
  if (moving && !location.hash && !scrollY) openCard(true);

  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => {
      for (const {target,isIntersecting} of entries) {
        if (!isIntersecting || dialog.open) continue;
        if (moving) target.classList.add('arrived');
        reveal.unobserve(target);
      }
    });
    function observe() {
      document.querySelectorAll('.intro,.heading,.grid article,.row,.bio').forEach(el => reveal.observe(el));
    }
    if (dialog.open) dialog.addEventListener('close',observe,{once:true});
    else observe();
  }
})();
