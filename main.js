document.querySelectorAll('[data-modal]').forEach(btn => {
  btn.addEventListener('click', () => {
    const id = 'modal-' + btn.getAttribute('data-modal');
    const dlg = document.getElementById(id);
    if (dlg && typeof dlg.showModal === 'function') dlg.showModal();
  });
});
document.querySelectorAll('[data-close]').forEach(btn => {
  btn.addEventListener('click', () => btn.closest('dialog').close());
});
document.querySelectorAll('.carousel').forEach(car => {
  const slides = car.querySelectorAll('.slide');
  let i = 0;
  const show = (n) => { slides.forEach((s,idx)=>s.classList.toggle('active', idx===n)); };
  car.querySelector('.prev').addEventListener('click', () => { i=(i-1+slides.length)%slides.length; show(i); });
  car.querySelector('.next').addEventListener('click', () => { i=(i+1)%slides.length; show(i); });
});
