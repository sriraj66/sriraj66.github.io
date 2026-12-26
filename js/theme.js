// Theme toggle (remembered across pages) and footer year
(function() {
  const input = document.getElementById('switch');
  const hours = new Date().getHours();
  let saved = null;
  try {
    saved = localStorage.getItem('theme');
  } catch (e) {}
  // Without a saved choice, use night mode between 7pm and 7am
  const night = saved ? saved === 'night' : hours >= 19 || hours <= 7;

  input.checked = night;
  document.body.classList.toggle('night', night);

  input.addEventListener('change', function() {
    document.body.classList.toggle('night', input.checked);
    try {
      localStorage.setItem('theme', input.checked ? 'night' : 'day');
    } catch (e) {}
  });

  document.querySelectorAll('.js-year').forEach(function(el) {
    el.textContent = new Date().getFullYear();
  });
})();
