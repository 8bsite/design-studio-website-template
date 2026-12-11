// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:hero
  motionKit.scene('hero', () => {
    const hero = document.getElementById('hero');
    const aperture = hero.querySelector('.hero__aperture');
    const sections = () => [...document.querySelectorAll('[data-8b-section]')].filter(section => section.getAttribute('data-8b-section') !== 'navigation');
    motionKit.measure(() => {
      const order = sections();
      const next = order[order.indexOf(hero) + 1];
      const target = next && next.id === 'statement' ? next.querySelector('.statement__dot') : null;
      if (!target) { motionKit.set(hero, { '--hero-dx': '0px', '--hero-dy': '0px', '--hero-s': '1' }); return; }
      const from = motionKit.box(aperture), to = motionKit.box(target);
      motionKit.set(hero, {
        '--hero-dx': `${(to.x + to.w / 2 - from.x - from.w / 2).toFixed(2)}px`,
        '--hero-dy': `${(to.y + to.h / 2 - from.y - from.h / 2).toFixed(2)}px`,
        '--hero-s': (to.w / from.w).toFixed(4)
      });
    });
  });

  // scene-script:work
  motionKit.scene('work', () => {
    const work = document.getElementById('work');
    const stage = work.querySelector('.work__stage');
    const frame = work.querySelector('.work__window');
    const track = work.querySelector('.work__track');
    const left = element => { let x = 0; for (let node = element; node; node = node.offsetParent) x += node.offsetLeft; return x; };
    motionKit.measure(() => {
      const run = Math.max(0, track.offsetWidth - (work.clientWidth - 2 * parseFloat(getComputedStyle(stage).paddingLeft)));
      motionKit.set(work, { '--run': `${Math.round(run)}px`, '--work-run': `${run.toFixed(2)}px` });
      const radius = innerWidth < 700 ? innerWidth * 2.1 : innerWidth * 0.95;
      const origin = left(frame);
      track.querySelectorAll('.case').forEach(card => {
        const offset = origin + card.offsetLeft + card.offsetWidth / 2 - run - innerWidth / 2;
        const angle = offset / radius;
        motionKit.set(card, {
          '--work-x': `${(radius * Math.sin(angle) - offset).toFixed(2)}px`,
          '--work-y': `${(radius * (1 - Math.cos(angle))).toFixed(2)}px`,
          '--work-r': `${(angle * 180 / Math.PI).toFixed(3)}deg`
        });
      });
    });
  });

  // scene-script:again
  motionKit.scene('again', () => {
    const again = document.getElementById('again');
    const stage = again.querySelector('.again__stage');
    const head = again.querySelector('.again__head');
    const wheel = again.querySelector('.again__wheel');
    motionKit.measure(() => {
      const count = wheel.querySelectorAll('.partner').length;
      const width = innerWidth, height = stage.offsetHeight;
      const headBottom = head.offsetTop + head.offsetHeight;
      const room = height - headBottom - innerHeight * 0.04;
      const card = Math.max(180, Math.min(width * (width < 700 ? 0.7 : 0.28), (room - 32) / 1.25));
      const arcTop = headBottom + Math.max(28, (room - card * 1.25) * 0.4);
      const radius = Math.max(width * 0.95, card * 3.3);
      const step = 2 * Math.asin((card + Math.max(18, width * 0.024)) / (2 * radius)) * 180 / Math.PI;
      motionKit.set(again, {
        '--card': `${card.toFixed(1)}px`,
        '--radius': `${radius.toFixed(1)}px`,
        '--step': `${step.toFixed(3)}deg`,
        '--arc-top': `${arcTop.toFixed(1)}px`,
        '--spin': `${Math.round(count * innerHeight * 0.42)}px`,
        '--again-from': `${(step * 0.55).toFixed(3)}deg`,
        '--again-to': `${(-(count - 0.45) * step).toFixed(3)}deg`,
        '--again-swing-r': `${Math.max(4, Math.asin(Math.min(1, width * 0.3 / radius)) * 180 / Math.PI - step * 0.55).toFixed(3)}deg`,
        '--again-swing-y': `${(-(arcTop - 40)).toFixed(2)}px`
      });
    });
  });

  // scene-script:studio
  motionKit.scene('studio', () => {
    const collage = document.querySelector('#studio .studio__collage');
    const tilt = [-8, 6, -4, 9, -6];
    motionKit.measure(() => {
      const shots = [...collage.querySelectorAll('.shot')];
      const total = 1 + (shots.length - 1) * 0.08;
      const cx = collage.offsetWidth / 2, cy = Math.min(collage.offsetHeight / 2, innerHeight * 0.45);
      shots.forEach((shot, index) => {
        const a = (shots.length - 1 - index) * 0.08 / total;
        motionKit.set(shot, {
          '--studio-x': `${(cx - shot.offsetLeft - shot.offsetWidth / 2).toFixed(2)}px`,
          '--studio-y': `${(cy - shot.offsetTop - shot.offsetHeight / 2).toFixed(2)}px`,
          '--studio-tilt': `${tilt[index % tilt.length]}deg`,
          '--studio-a': a.toFixed(5),
          '--studio-b': (a + 1 / total).toFixed(5)
        });
      });
    });
  });

  // scene-script:footer
  motionKit.scene('footer', () => {
    const footer = document.getElementById('footer');
    const aperture = footer.querySelector('.footer__aperture');
    const period = footer.querySelector('.footer__period');
    motionKit.measure(() => motionKit.set(footer, { '--footer-dot': (period.offsetWidth / aperture.offsetWidth).toFixed(4) }));
  });
}
