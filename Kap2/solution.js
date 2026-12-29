document.querySelectorAll('.solution').forEach((solution, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'solution-toggle';

  if (!solution.id) solution.id = 'solution-toggle-target-' + (index + 1);

  button.setAttribute('aria-controls', solution.id);

  function setExpanded(expanded) {
    solution.classList.toggle('solution-collapsed', !expanded);
    button.setAttribute('aria-expanded', String(expanded));
    button.textContent = expanded ? 'Skjul løsning' : 'Vis løsning';
  }

  button.addEventListener('click', () => {
    setExpanded(solution.classList.contains('solution-collapsed'));
  });

  setExpanded(false);
  solution.before(button);
});