(function () {
  var PROJECTS = {
    portfolio: {
      index: '01',
      title: 'Personal Portfolio',
      img: '/src/assets/images/project_portfolio_showcase_1798353084982.jpg',
      alt: 'Minimalist laptop displaying a personal portfolio web layout',
      summary:
        'A clean, responsive personal website designed to introduce myself, present my academic path at Bosscoder School of Technology, and showcase my work.',
      stack: 'HTML5 · CSS3 · JavaScript · Responsive Grid',
      highlights: [
        'Clean Cobalt design system with balanced typography and crisp card spacing.',
        'Mobile-first responsive navigation, keyboard-accessible modals, and one-click contact copy actions.',
        'Careful portrait framing and lightweight performance without heavy frameworks.',
      ],
      url: 'https://github.com/durgalejeevan4-oss',
    },
    'java-dsa': {
      index: '02',
      title: 'Java Practice',
      img: '/src/assets/images/project_java_algorithms_1798353085069.jpg',
      alt: 'Abstract geometric connected nodes representing data structures and algorithms',
      summary:
        'A structured practice log of Java programs and algorithmic problem-solving exercises focused on strengthening fundamentals in object-oriented programming and data structures.',
      stack: 'Java · Data Structures · Algorithms · Git',
      highlights: [
        'Covers core syntax, control flow, arrays, strings, recursion, and object-oriented concepts.',
        'Built iteratively alongside first-year B.Tech AI & ML coursework.',
        'Tracked and organized using Git and GitHub for consistent daily progress.',
      ],
      url: 'https://github.com/durgalejeevan4-oss',
    },
    'web-dev': {
      index: '03',
      title: 'Web Development',
      img: '/src/assets/images/project_web_layouts_1798353084478.jpg',
      alt: 'Architectural grid layout sketches beside a drafting pen and steel ruler',
      summary:
        'A collection of focused front-end layout studies practicing semantic HTML, modern CSS Flexbox and Grid systems, accessible contrast, and clean visual spacing.',
      stack: 'HTML5 · CSS Flexbox · CSS Grid · Accessibility',
      highlights: [
        'Explores multi-column grids, editorial ledger rows, and bento showcase layouts.',
        'Tests viewport integrity across desktop (1440px), tablet, and mobile screens.',
        'Emphasizes clean readability, semantic tags, and lightweight performance.',
      ],
      url: 'https://github.com/durgalejeevan4-oss',
    },
  };

  var toastTimer = null;

  function showToast(message) {
    var toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.hidden = true;
    }, 2400);
  }

  function openModal(modalId) {
    var modal = document.getElementById(modalId);
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    var closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modalId) {
    var modal = document.getElementById(modalId);
    if (!modal) return;
    modal.hidden = true;
    var anyOpen = document.querySelector('.modal-backdrop:not([hidden])');
    if (!anyOpen) {
      document.body.style.overflow = '';
    }
  }

  function openProjectModal(projectId) {
    var project = PROJECTS[projectId];
    if (!project) return;

    document.getElementById('project-modal-index').textContent = project.index;
    document.getElementById('project-modal-title').textContent = project.title;
    var img = document.getElementById('project-modal-img');
    img.src = project.img;
    img.alt = project.alt;
    document.getElementById('project-modal-summary').textContent = project.summary;
    document.getElementById('project-modal-stack').textContent = project.stack;
    document.getElementById('project-modal-link').href = project.url;

    var list = document.getElementById('project-modal-highlights');
    list.innerHTML = '';
    project.highlights.forEach(function (text) {
      var li = document.createElement('li');
      li.textContent = text;
      list.appendChild(li);
    });

    openModal('project-modal');
  }

  function copyToClipboard(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(function () {
          showToast('Copied ' + label + ': ' + text);
        })
        .catch(function () {
          fallbackCopy(text, label);
        });
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showToast('Copied ' + label + ': ' + text);
    } catch (e) {
      showToast('Unable to copy automatically');
    }
    document.body.removeChild(textarea);
  }

  // Project card interactions
  document.querySelectorAll('[data-project-id]').forEach(function (card) {
    card.addEventListener('click', function () {
      openProjectModal(card.getAttribute('data-project-id'));
    });
    card.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openProjectModal(card.getAttribute('data-project-id'));
      }
    });
  });

  // Modal close buttons & backdrop clicks
  document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      closeModal(btn.getAttribute('data-close-modal'));
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach(function (backdrop) {
    backdrop.addEventListener('click', function (event) {
      if (event.target === backdrop) {
        closeModal(backdrop.id);
      }
    });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop:not([hidden])').forEach(function (modal) {
        closeModal(modal.id);
      });
    }
  });

  // Copy buttons
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-copy');
      var label = value.indexOf('@') !== -1 ? 'email' : 'phone';
      copyToClipboard(value, label);
    });
  });

  // Mobile navigation toggle
  var menuBtn = document.getElementById('mobile-menu-btn');
  var mobileNav = document.getElementById('mobile-nav');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', function () {
      var expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menuBtn.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }
})();
