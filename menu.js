// Projects menu: opens on hover with a mouse. On phones (no hover),
// the first tap on "Projects" opens the menu instead of leaving the page.
var noHover = window.matchMedia('(hover: none)').matches;
document.querySelectorAll('.dropdown').forEach(function (drop) {
  var btn = drop.querySelector('.drop-btn');
  function setOpen(open) {
    drop.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
  }
  btn.addEventListener('click', function (e) {
    if (noHover && !drop.classList.contains('open')) {
      e.preventDefault();
      setOpen(true);
    }
  });
  drop.addEventListener('mouseenter', function () { btn.setAttribute('aria-expanded', true); });
  drop.addEventListener('mouseleave', function () { setOpen(false); });
  btn.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); drop.querySelector('.drop-menu a').focus(); }
  });
  drop.addEventListener('focusout', function (e) { if (!drop.contains(e.relatedTarget)) setOpen(false); });
  document.addEventListener('click', function (e) { if (!drop.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && drop.classList.contains('open')) { setOpen(false); btn.focus(); } });
});
