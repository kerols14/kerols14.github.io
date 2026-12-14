// Opens and closes the Projects menu on click or tap (phones have no hover).
document.querySelectorAll('.dropdown').forEach(function (drop) {
  var btn = drop.querySelector('.drop-btn');
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    var open = drop.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  document.addEventListener('click', function (e) {
    if (!drop.contains(e.target)) { drop.classList.remove('open'); btn.setAttribute('aria-expanded', false); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { drop.classList.remove('open'); btn.setAttribute('aria-expanded', false); btn.focus(); }
  });
});
