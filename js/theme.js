// Theme toggle (remembered across pages), footer year and experience durations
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

  // Months count inclusively (May to May is 1 month); no data-to means "Present"
  function monthIndex(value) {
    if (!value) {
      const now = new Date();
      return now.getFullYear() * 12 + now.getMonth();
    }
    const parts = value.split('-');
    return Number(parts[0]) * 12 + Number(parts[1]) - 1;
  }

  function duration(from, to) {
    const total = monthIndex(to) - monthIndex(from) + 1;
    const years = Math.floor(total / 12);
    const months = total % 12;
    const text = [];
    if (years) text.push(years + (years === 1 ? ' yr' : ' yrs'));
    if (months) text.push(months + (months === 1 ? ' mo' : ' mos'));
    return text.join(' ');
  }

  const jobs = Array.from(document.querySelectorAll('.job__time[data-from]'));
  jobs.forEach(function(el) {
    el.textContent += ' · ' + duration(el.dataset.from, el.dataset.to);
  });

  const total = document.querySelector('.js-total-exp');
  if (total && jobs.length) {
    const start = jobs.map(function(el) { return el.dataset.from; }).sort()[0];
    total.textContent = duration(start);
    total.parentElement.hidden = false;
  }
})();
