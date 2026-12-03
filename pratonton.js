(() => {
  if (typeof HTMLDialogElement === 'undefined') return;

  const dialog = document.createElement('dialog');
  dialog.className = 'pratonton-dialog';
  dialog.setAttribute('aria-labelledby', 'tajuk-pratonton');
  dialog.innerHTML = `
    <div class="pratonton-bar">
      <h2 id="tajuk-pratonton"></h2>
      <form method="dialog"><button class="btn btn-garis" autofocus>Tutup</button></form>
    </div>
    <div class="pratonton-gambar"><img alt=""></div>
    <a class="pratonton-pautan" target="_blank" rel="noopener">Buka gambar penuh</a>`;
  document.body.append(dialog);

  const heading = dialog.querySelector('h2');
  const image = dialog.querySelector('img');
  const fullImage = dialog.querySelector('a');
  let trigger;

  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-preview]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    trigger = link;
    heading.textContent = link.dataset.preview || link.closest('article')?.querySelector('h3, h4')?.textContent || 'Contoh produk';
    image.alt = link.querySelector('img')?.alt || link.getAttribute('aria-label') || heading.textContent;
    image.src = fullImage.href = link.href;
    dialog.showModal();
  });

  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });

  dialog.addEventListener('close', () => {
    image.removeAttribute('src');
    trigger?.focus({ preventScroll: true });
  });
})();
