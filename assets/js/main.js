/* ==========================================================================
   Creative Media House — Interactive JavaScript
   Navigation, Scroll Reveals, Counters, Filters, Blog Modal, Lead & WA Forms
   ========================================================================== */

(function () {
  'use strict';

  const PRIMARY_WA = '919911955818';

  // 1. Sticky Header Scroll State
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 2. Mobile Drawer Navigation
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileClose = document.getElementById('mobile-drawer-close');

  const closeDrawer = () => {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  if (mobileToggle && mobileDrawer) {
    mobileToggle.setAttribute('aria-expanded', 'false');
    mobileToggle.addEventListener('click', () => {
      mobileDrawer.classList.add('open');
      mobileDrawer.setAttribute('aria-hidden', 'false');
      mobileToggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    });
    if (mobileClose) mobileClose.addEventListener('click', closeDrawer);
    mobileDrawer.addEventListener('click', (e) => {
      if (e.target === mobileDrawer) closeDrawer();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeDrawer();
        closeModal();
        if (waPopup) waPopup.classList.remove('open');
      }
    });
  }

  // Mobile Services Accordion
  document.querySelectorAll('.mobile-acc-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sub = btn.nextElementSibling;
      if (sub) {
        sub.classList.toggle('open');
        const expanded = sub.classList.contains('open');
        btn.setAttribute('aria-expanded', expanded);
      }
    });
  });

  // 3. Scroll Reveal Observer
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // 4. Animated Metric Counters
  const counters = document.querySelectorAll('[data-count]');
  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const decimals = (el.dataset.count.split('.')[1] || '').length;
    const duration = 1300;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = target * eased;
      el.textContent = prefix + val.toFixed(decimals) + suffix;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = prefix + target.toFixed(decimals) + suffix;
    };
    requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window && counters.length) {
    const cio = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    counters.forEach((el) => cio.observe(el));
  }

  // 5. Category Filter Tabs (Services / Portfolio / Blog)
  document.querySelectorAll('[data-filter-group]').forEach((group) => {
    const targetSelector = group.dataset.filterGroup;
    const items = document.querySelectorAll(targetSelector);
    const buttons = group.querySelectorAll('.filter-btn');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        buttons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        items.forEach((item) => {
          const cats = (item.dataset.category || '').split(' ');
          const match = filter === 'all' || cats.includes(filter);
          item.style.display = match ? '' : 'none';
          if (match) item.classList.add('visible');
        });
      });
    });
  });

  // 6. FAQ Accordion
  document.querySelectorAll('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-a');
      const isOpen = item.classList.contains('open');

      // Close sibling FAQs in same list
      item.parentElement.querySelectorAll('.faq-item.open').forEach((other) => {
        if (other !== item) {
          other.classList.remove('open');
          other.querySelector('.faq-a').style.maxHeight = null;
          other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
        }
      });

      if (isOpen) {
        item.classList.remove('open');
        answer.style.maxHeight = null;
        btn.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 7. Blog Article Reader Modal
  const modal = document.getElementById('article-modal');
  const modalTitle = document.getElementById('modal-article-title');
  const modalCat = document.getElementById('modal-article-cat');
  const modalBody = document.getElementById('modal-article-body');
  const modalClose = document.getElementById('modal-article-close');

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (modal) {
    document.querySelectorAll('[data-article]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.article;
        const tpl = document.getElementById('article-data-' + key);
        if (!tpl) return;
        modalCat.textContent = tpl.dataset.cat || 'Insight';
        modalTitle.textContent = tpl.dataset.title || '';
        modalBody.innerHTML = tpl.innerHTML;
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });
    if (modalClose) modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  const CONTACT_EMAIL = 'creativemediahouse567@gmail.com';
  const FORMSUBMIT_AJAX = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

  // 8. Lead Capture Forms -> Email (FormSubmit) + Direct WhatsApp & Mailto Fallbacks
  document.querySelectorAll('form[data-lead-form]').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if ((form.querySelector('[name="_honey"]')?.value || '').trim() !== '') {
        return;
      }

      const status = form.querySelector('.form-status');
      const submitBtn = form.querySelector('button[type="submit"]');
      const origBtnHtml = submitBtn ? submitBtn.innerHTML : '';

      const name = (form.querySelector('[name="name"]')?.value || '').trim();
      const phone = (form.querySelector('[name="phone"]')?.value || '').trim();
      const email = (form.querySelector('[name="email"]')?.value || '').trim();
      const service = (form.querySelector('[name="service"]')?.value || 'Digital Marketing').trim();
      const company = (form.querySelector('[name="company"]')?.value || '').trim();
      const message = (form.querySelector('[name="message"]')?.value || '').trim();

      const digits = phone.replace(/\D/g, '');
      if (name.length < 2 || digits.length < 10) {
        if (status) {
          status.className = 'form-status error';
          status.textContent = 'Please enter your name and a valid 10-digit phone or WhatsApp number.';
        }
        return;
      }

      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (status) {
          status.className = 'form-status error';
          status.textContent = 'Please enter a valid email address or leave the email field blank.';
        }
        return;
      }

      const summaryLines = [
        'Hello Creative Media House,',
        `Name: ${name}`,
        `Phone / WhatsApp: ${phone}`,
        email ? `Email: ${email}` : '',
        company ? `Business: ${company}` : '',
        `Service Needed: ${service}`,
        message ? `Project Goals: ${message}` : '',
        `Source Page: ${window.location.href}`
      ].filter(Boolean);

      const waUrl = `https://wa.me/${PRIMARY_WA}?text=${encodeURIComponent(summaryLines.join('\n'))}`;
      const subject = `New Website Inquiry — ${service} (${name})`;
      const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summaryLines.join('\n'))}`;

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending Inquiry...';
      }
      if (status) {
        status.className = 'form-status';
        status.textContent = '';
      }

      const payload = {
        _subject: subject,
        _template: 'table',
        _captcha: 'false',
        name,
        phone,
        email: email || 'Not provided',
        company: company || 'Not provided',
        service,
        message: message || 'No additional details provided',
        source_page: window.location.href
      };
      if (email) payload._replyto = email;

      try {
        const res = await fetch(FORMSUBMIT_AJAX, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify(payload)
        });
        const data = await res.json().catch(() => ({}));

        if (res.ok && String(data.success).toLowerCase() !== 'false') {
          if (status) {
            status.className = 'form-status success';
            status.innerHTML =
              `Thank you, <strong>${escapeHtml(name)}</strong>! Your inquiry for <strong>${escapeHtml(service)}</strong> has been sent to our team at <strong>${CONTACT_EMAIL}</strong>. For faster response, you can also ` +
              `<a href="${waUrl}" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:700;color:#0e5e31;">chat on WhatsApp now</a>.`;
          }
          form.reset();
        } else {
          throw new Error(data.message || 'Submission could not be completed');
        }
      } catch (err) {
        if (status) {
          status.className = 'form-status error';
          status.innerHTML =
            `We could not send your message automatically right now. Please ` +
            `<a href="${mailtoUrl}" style="text-decoration:underline;font-weight:700;color:#991b1b;">email it directly to ${CONTACT_EMAIL}</a> or ` +
            `<a href="${waUrl}" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:700;color:#991b1b;">send it on WhatsApp</a>.`;
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = origBtnHtml;
        }
      }
    });
  });

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // 9. Floating WhatsApp Widget
  const waFab = document.getElementById('wa-fab-btn');
  const waPopup = document.getElementById('wa-popup');
  const waClose = document.getElementById('wa-popup-close');

  if (waFab && waPopup) {
    waFab.addEventListener('click', () => {
      waPopup.classList.toggle('open');
    });
    if (waClose) {
      waClose.addEventListener('click', () => waPopup.classList.remove('open'));
    }
  }
})();
