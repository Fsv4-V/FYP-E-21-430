(() => {
  const modal = document.getElementById('s7-preview');
  let opener;
  if (modal && typeof modal.showModal === 'function') {
    document.querySelectorAll('[data-preview]').forEach(a => {
      a.addEventListener('click', ev => {
        ev.preventDefault();
        opener = a;
        const img = a.querySelector('img');
        modal.querySelector('img').src = a.href;
        modal.querySelector('img').alt = img.alt;
        modal.querySelector('p').textContent = img.alt;
        modal.showModal();
        modal.querySelector('button').focus();
      });
    });
    modal.querySelector('button').addEventListener('click', () => modal.close());
    modal.addEventListener('click', ev => { if (ev.target === modal) modal.close(); });
    modal.addEventListener('close', () => opener && opener.focus());
  }
  const bar = document.querySelector('#progress-bar');
  const progress = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    if (bar) bar.style.width = (max > 0 ? doc.scrollTop / max * 100 : 0) + '%';
  };
  window.addEventListener('scroll', progress, {passive:true});
  progress();
})();
