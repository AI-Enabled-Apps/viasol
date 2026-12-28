{
  // Ticking goals raises the sun, as in the app.
  const hero = document.querySelector('.hero'), boxes = [...hero.querySelectorAll('input')], count = document.getElementById('count');
  const draw = () => {
    const n = boxes.filter(b => b.checked).length;
    hero.style.setProperty('--p', n / boxes.length);
    count.textContent = n === boxes.length ? count.dataset.done : count.dataset.count.replace('{n}', n).replace('{all}', boxes.length);
  };
  boxes.forEach(b => b.addEventListener('change', draw));
  draw();

  // The first picture shows the current month; picking a month opens it below and changes the first picture too.
  const months = [...document.querySelectorAll('.year button')], land = document.getElementById('land'), stops = document.querySelectorAll('#day stop');
  const pick = i => {
    months.forEach((m, k) => m.setAttribute('aria-pressed', k === i));
    land.setAttribute('href', `${SCENES}${i + 1}.svg`);
    stops.forEach((s, k) => s.setAttribute('stop-color', SKIES[i][k]));
  };
  months.forEach((m, i) => m.addEventListener('click', () => pick(i)));
  pick(new Date().getMonth());
}
