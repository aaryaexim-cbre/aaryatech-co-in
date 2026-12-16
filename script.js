(function(){
  // Back-to-top button
  var toTopBtn = document.getElementById('toTopBtn');
  if (toTopBtn) {
    function updateToTop() {
      toTopBtn.classList.toggle('show', window.scrollY > 500);
    }
    window.addEventListener('scroll', updateToTop, { passive: true });
    updateToTop();
    toTopBtn.addEventListener('click', function(){
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Reveal-on-scroll
  try {
    var els = document.querySelectorAll('.reveal');
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach(function(el){ io.observe(el); });
  } catch (e) {}
})();
