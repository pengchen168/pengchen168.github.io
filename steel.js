// The links open the full illustrations directly if JavaScript is unavailable.
const viewer = document.querySelector('.sd-figure');
const enlarge = viewer.querySelector('.sd-zoom');
const illustration = viewer.querySelector('#example-image');
const description = viewer.querySelector('figcaption span');
const choices = viewer.querySelectorAll('.sd-options a');
const modal = document.querySelector('.sd-dialog');

for (const link of choices) {
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    choices.forEach((item) => item.removeAttribute('aria-current'));
    link.setAttribute('aria-current', 'true');
    illustration.src = link.href;
    illustration.alt = link.dataset.alt;
    enlarge.href = link.href;
    enlarge.setAttribute('aria-label', 'Enlarge illustration of ' + link.dataset.caption.toLowerCase());
    description.textContent = link.dataset.caption;
  });
}

if (typeof modal.showModal === 'function') {
  enlarge.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    modal.querySelector('img').src = illustration.src;
    modal.querySelector('img').alt = illustration.alt;
    modal.querySelector('p').textContent = 'Illustration · ' + description.textContent;
    modal.showModal();
  });
  modal.querySelector('button').addEventListener('click', () => modal.close());
  modal.addEventListener('click', (event) => {
    if (event.target !== modal) return;
    const box = modal.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) modal.close();
  });
}
