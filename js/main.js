$(function() {
  const introHeight = document.querySelector('.intro').offsetHeight;
  const topButton = document.getElementById('top-button');
  const $topButton = $('#top-button');

  window.addEventListener(
    'scroll',
    function() {
      if (window.scrollY > introHeight) {
        $topButton.fadeIn();
      } else {
        $topButton.fadeOut();
      }
    },
    false
  );

  topButton.addEventListener('click', function() {
    $('html, body').animate({ scrollTop: 0 }, 500);
  });

  const hand = document.querySelector('.emoji.wave-hand');

  function waveOnLoad() {
    hand.classList.add('wave');
    setTimeout(function() {
      hand.classList.remove('wave');
    }, 2000);
  }

  setTimeout(function() {
    waveOnLoad();
  }, 1000);

  hand.addEventListener('mouseover', function() {
    hand.classList.add('wave');
  });

  hand.addEventListener('mouseout', function() {
    hand.classList.remove('wave');
  });

  // Paginate "Other Projects"
  const PAGE_SIZE = 6;
  const section = document.getElementById('other-projects');
  const projects = section.querySelectorAll('.project');
  const pager = section.querySelector('.pagination');
  const pageCount = Math.ceil(projects.length / PAGE_SIZE);
  let currentPage = 1;

  function addButton(label, page, disabled) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.disabled = disabled;
    if (label === String(currentPage)) {
      button.setAttribute('aria-current', 'page');
    }
    button.addEventListener('click', function() {
      showPage(page);
      section.scrollIntoView({ behavior: 'smooth' });
    });
    pager.appendChild(button);
  }

  function showPage(page) {
    currentPage = page;
    projects.forEach(function(project, i) {
      project.hidden = Math.floor(i / PAGE_SIZE) !== page - 1;
    });
    pager.innerHTML = '';
    if (pageCount < 2) return;
    addButton('Prev', page - 1, page === 1);
    for (let n = 1; n <= pageCount; n++) {
      addButton(String(n), n, false);
    }
    addButton('Next', page + 1, page === pageCount);
  }

  showPage(1);

  // Screenshot carousels
  document.querySelectorAll('.carousel').forEach(function(carousel) {
    const slides = carousel.querySelectorAll('.carousel__slide');
    const dots = carousel.querySelector('.carousel__dots');
    let current = 0;

    function show(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach(function(slide, i) {
        slide.hidden = i !== current;
      });
      dots.querySelectorAll('button').forEach(function(dot, i) {
        dot.setAttribute('aria-current', String(i === current));
      });
    }

    slides.forEach(function(slide, i) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', 'Show screenshot ' + (i + 1));
      dot.addEventListener('click', function() {
        show(i);
      });
      dots.appendChild(dot);
    });

    carousel.querySelector('.carousel__arrow--prev').addEventListener('click', function() {
      show(current - 1);
    });
    carousel.querySelector('.carousel__arrow--next').addEventListener('click', function() {
      show(current + 1);
    });

    show(0);
  });

  window.sr = ScrollReveal({
    reset: false,
    duration: 600,
    easing: 'cubic-bezier(.694,0,.335,1)',
    scale: 1,
    viewFactor: 0.3,
  });

  sr.reveal('.background');
  sr.reveal('.skills');
  sr.reveal('.experience', { viewFactor: 0.2 });
  sr.reveal('.featured-projects', { viewFactor: 0.1 });
  sr.reveal('.other-projects', { viewFactor: 0.05 });
});
