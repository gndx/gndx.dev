import { inView, scroll } from 'motion';

class StudioExperience extends HTMLElement {
  private motion = matchMedia('(prefers-reduced-motion: reduce)');
  private dispose?: () => void;

  connectedCallback() {
    this.motion.addEventListener('change', this.refresh);
    this.refresh();
  }

  disconnectedCallback() {
    this.motion.removeEventListener('change', this.refresh);
    this.dispose?.();
  }

  private refresh = () => {
    this.dispose?.();
    if (this.motion.matches) return;
    const intro = this.querySelector<HTMLElement>('.intro')!;
    const art = this.querySelector<HTMLElement>('.art')!;
    const process = this.querySelector<HTMLElement>('.process')!;
    const steps = [...process.querySelectorAll('li')];
    const controller = new AbortController();
    const { signal } = controller;

    const stopStack = scroll(progress => {
      art.style.setProperty('--gap', (17 - progress * 12.7) + 'cqw');
      art.style.setProperty('--turn', (progress * -38) + 'deg');
    }, { target: art, offset: ['start 15%', 'end start'] });

    const stopSteps = scroll(progress => {
      process.style.setProperty('--progress', String(progress));
      process.dataset.phase = String(Math.round(progress * (steps.length - 1)));
    }, { target: process.querySelector('ol')!, offset: ['start 65%', 'end 55%'] });

    const stopReveal = inView(this.querySelectorAll('.offer, .guide, #contacto'), el => {
      el.classList.add('arrived');
    }, { margin: '0px 0px -4% 0px' });

    intro.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse') return;
      const rect = intro.getBoundingClientRect();
      art.style.setProperty('--yaw', ((event.clientX - rect.left) / rect.width - .5) * 16 + 'deg');
      art.style.setProperty('--pitch', (.5 - (event.clientY - rect.top) / rect.height) * 13 + 'deg');
    }, {signal});
    intro.addEventListener('pointerleave', () => {
      art.style.removeProperty('--yaw');
      art.style.removeProperty('--pitch');
    }, {signal});

    for (const card of this.querySelectorAll<HTMLElement>('.offer')) {
      card.addEventListener('pointermove', event => {
        if (event.pointerType !== 'mouse') return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--x', event.clientX - rect.left + 'px');
        card.style.setProperty('--y', event.clientY - rect.top + 'px');
      }, {signal});
    }

    this.dispose = () => {
      controller.abort();
      stopStack();
      stopSteps();
      stopReveal();
      for (const key of ['--yaw','--pitch','--turn','--gap']) art.style.removeProperty(key);
      process.style.removeProperty('--progress');
      delete process.dataset.phase;
      this.querySelectorAll('.arrived').forEach(el => el.classList.remove('arrived'));
    };
  };
}

if (!customElements.get('studio-experience')) customElements.define('studio-experience', StudioExperience);
