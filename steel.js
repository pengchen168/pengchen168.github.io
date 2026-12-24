// The links open the full illustrations directly if JavaScript is unavailable.
const modal = document.querySelector('.sd-dialog');
const plainClick = event => !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;

for (const viewer of document.querySelectorAll('.sd-figure')) {
  const enlarge = viewer.querySelector('.sd-zoom');
  const illustration = enlarge.querySelector('img');
  const description = viewer.querySelector('figcaption span');
  const choices = viewer.querySelectorAll('.sd-options a');

  for (const link of choices) {
    link.addEventListener('click', (event) => {
      if (!plainClick(event)) return;
      event.preventDefault();
      choices.forEach((item) => item.removeAttribute('aria-current'));
      link.setAttribute('aria-current', 'true');
      illustration.src = link.href;
      illustration.alt = link.dataset.alt;
      enlarge.href = link.href;
      enlarge.setAttribute('aria-label', 'Enlarge illustration of ' + link.dataset.caption);
      description.textContent = link.dataset.caption;
    });
  }

  enlarge.addEventListener('click', (event) => {
    if (!plainClick(event) || !modal?.showModal) return;
    event.preventDefault();
    modal.querySelector('img').src = illustration.src;
    modal.querySelector('img').alt = illustration.alt;
    modal.querySelector('p').textContent = 'Illustration · ' + description.textContent;
    modal.showModal();
  });
}

if (modal) {
  modal.querySelector('button').addEventListener('click', () => modal.close());
  modal.addEventListener('click', (event) => {
    if (event.target !== modal) return;
    const box = modal.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) modal.close();
  });
}
