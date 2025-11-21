// Main UI script: menu toggle, quick action, login panel, contact/login basic validation.
// Keep this file simple and Termux-editable.

(function () {
  // util
  const $ = sel => document.querySelector(sel);
  const $$ = sel => Array.from(document.querySelectorAll(sel));

  // Menu logic
  const hamburger = $('#hamburger');
  const mobileMenu = $('#mobile-menu');
  const menuClose = $('#menu-close');

  function openMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.add('open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    hamburger && hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    hamburger && hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger && hamburger.addEventListener('click', () => {
    if (mobileMenu.classList.contains('open')) closeMenu();
    else openMenu();
  });
  menuClose && menuClose.addEventListener('click', closeMenu);

  // Menu expanders (accordion-like)
  $$('.menu-expander').forEach(btn => {
    btn.addEventListener('click', () => {
      // Basic behavior: toggle an imaginary submenu (you can extend to real UL)
      btn.classList.toggle('active');
      // look if next sibling is UL and toggle (optional)
      const next = btn.nextElementSibling;
      if (next && next.tagName === 'UL') next.classList.toggle('open');
    });
  });

  // Quick action (jump to contact)
  const quick = $('#quick-action');
  quick && quick.addEventListener('click', () => {
    location.href = '#contact';
  });

  // Year filler
  document.addEventListener('DOMContentLoaded', () => {
    const y = document.getElementById('year');
    if (y) y.textContent = new Date().getFullYear();
  });

  // Login panel behaviour
  const toggle = $('#login-toggle');
  const panel = $('#login-panel');
  const panelInner = panel?.querySelector('.panel-inner');
  const loginClose = $('#login-close');
  const loginForm = $('#login-form');
  const loginMsg = $('#login-message');
  const demoBtn = $('#demo-login');
  let loginOpen = false;

  function openLogin() {
    if (!panel) return;
    panel.classList.add('open');
    toggle && toggle.setAttribute('aria-expanded', 'true');
    panel.setAttribute('aria-hidden', 'false');
    setTimeout(() => panel.querySelector('input')?.focus(), 280);
    loginOpen = true;
  }
  function closeLogin() {
    if (!panel) return;
    panel.classList.remove('open');
    toggle && toggle.setAttribute('aria-expanded', 'false');
    panel.setAttribute('aria-hidden', 'true');
    panelInner && panelInner.classList.remove('success');
    toggle && toggle.focus();
    loginOpen = false;
  }

  toggle && toggle.addEventListener('click', () => loginOpen ? closeLogin() : openLogin());
  loginClose && loginClose.addEventListener('click', closeLogin);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && loginOpen) closeLogin(); });

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!loginMsg) return;
      loginMsg.textContent = '';
      const email = loginForm.email?.value?.trim() || '';
      const pass = loginForm.password?.value || '';

      if (!email) return loginMsg.textContent = 'Enter email';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return loginMsg.textContent = 'Enter a valid email';
      if (!pass || pass.length < 6) return loginMsg.textContent = 'Password must be at least 6 characters';

      loginForm.querySelector('.submit').disabled = true;
      loginMsg.textContent = 'Signing in…';

      setTimeout(() => {
        loginMsg.textContent = 'Welcome back!';
        panelInner && panelInner.classList.add('success');
        setTimeout(() => {
          loginForm.reset();
          loginForm.querySelector('.submit').disabled = false;
          loginMsg.textContent = '';
          closeLogin();
        }, 650);
      }, 800);
    });
  }

  demoBtn && demoBtn.addEventListener('click', () => {
    if (!loginForm) return;
    loginForm.email.value = 'demo@local';
    loginForm.password.value = 'demopass';
    loginForm.querySelector('.submit')?.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 300 });
    setTimeout(() => loginForm.dispatchEvent(new Event('submit', { cancelable: true })), 260);
  });

  // Contact form basic client-side handling (progressless)
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      // Let HTML form submit normally to Formspree. But we can show a quick message.
      setTimeout(() => {
        alert('Message submitted (if using Formspree). Check inbox/endpoint.');
      }, 150);
    });
  }

  // Expose closeMenu to global so in-index links can call closeMenu()
  window.closeMenu = closeMenu;

})();
