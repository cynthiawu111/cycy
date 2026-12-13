/* OFF/ROUTE — lightweight vanilla JavaScript interactions */
'use strict';
document.addEventListener('DOMContentLoaded', () => {
  // Shared mobile navigation: keeps aria-expanded and menu visibility in sync.
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      nav.classList.toggle('is-open', open);
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }
  const current = document.body.dataset.page;
  const active = document.querySelector(`[data-nav="${current}"]`);
  if (active) active.setAttribute('aria-current', 'page');

  // Atlas: accessible filter controls and browser-local saved shortlist.
  const cards = Array.from(document.querySelectorAll('.atlas-card'));
  if (cards.length) {
    const names = { venice: 'Venice', florence: 'Florence', rome: 'Rome', milan: 'Milan' };
    const storageKey = 'offroute-saved-cities-v1';
    let saved = [];
    try { const val = JSON.parse(localStorage.getItem(storageKey) || '[]'); saved = Array.isArray(val) ? val.filter(v => Object.hasOwn(names,v)) : []; }
    catch (_) { saved = []; }
    const list = document.querySelector('#shortlist');
    const count = document.querySelector('#saved-count');
    const renderSaved = () => {
      list.replaceChildren();
      if (!saved.length) {
        const empty = document.createElement('li'); empty.className = 'empty-state';
        empty.textContent = 'No cities saved yet. Tap + Save on a city.';
        list.appendChild(empty);
      } else saved.forEach(city => {
        const li = document.createElement('li'); li.textContent = names[city]; list.appendChild(li);
      });
      count.textContent = String(saved.length).padStart(2, '0');
      document.querySelectorAll('[data-save]').forEach(btn => {
        const yes = saved.includes(btn.dataset.save);
        btn.setAttribute('aria-pressed', String(yes));
        btn.setAttribute('aria-label', `${yes ? 'Remove' : 'Save'} ${names[btn.dataset.save]} ${yes ? 'from' : 'to'} your shortlist`);
        btn.querySelector('.save-icon').textContent = yes ? '✓' : '＋';
        btn.querySelector('.save-label').textContent = yes ? 'Saved' : 'Save';
      });
    };
    const persist = () => { try { localStorage.setItem(storageKey, JSON.stringify(saved)); } catch (_) { /* private-browsing fallback */ } };
    document.querySelectorAll('[data-save]').forEach(btn => btn.addEventListener('click', () => {
      const city = btn.dataset.save;
      saved = saved.includes(city) ? saved.filter(v => v !== city) : [...saved, city];
      persist(); renderSaved();
    }));
    document.querySelector('#clear-saved').addEventListener('click', () => { saved = []; persist(); renderSaved(); });
    document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      let visible = 0;
      cards.forEach(card => { const show = filter === 'all' || card.dataset.mood === filter; card.hidden = !show; if (show) visible++; });
      document.querySelectorAll('[data-filter]').forEach(b => {
        const selected = b === button; b.classList.toggle('is-active', selected); b.setAttribute('aria-pressed', String(selected));
      });
      document.querySelector('#results').textContent = `Showing ${visible} ${visible === 1 ? 'city' : 'cities'}`;
    }));
    renderSaved();
  }

  // Project page: local postcard preview; user-provided text is inserted with textContent (not HTML).
  const form = document.querySelector('#note-form');
  if (form) {
    const textarea = document.querySelector('#note-text');
    const charCount = document.querySelector('#char-count');
    const postcard = document.querySelector('#postcard');
    textarea.addEventListener('input', () => { charCount.textContent = `${textarea.value.length} / 160 characters`; });
    form.addEventListener('submit', event => {
      event.preventDefault();
      const note = textarea.value.trim();
      if (!note) { textarea.focus(); return; }
      document.querySelector('#postcard-text').textContent = note;
      form.hidden = true; postcard.hidden = false; postcard.focus();
    });
    document.querySelector('#reset-note').addEventListener('click', () => {
      postcard.hidden = true; form.hidden = false; textarea.focus();
    });
  }
});
