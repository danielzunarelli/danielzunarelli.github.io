// Theme toggle: o tema inicial já é aplicado por um script inline no <head>.
(function () {
  var root = document.documentElement;
  var toggle = document.getElementById('theme-toggle');
  if (!toggle) return;

  toggle.checked = root.getAttribute('data-theme') === 'dark';

  toggle.addEventListener('change', function () {
    var theme = this.checked ? 'dark' : 'light';
    // Desliga as transições para todas as cores mudarem no mesmo quadro.
    root.classList.add('theme-switching');
    root.setAttribute('data-theme', theme);
    void root.offsetHeight; // força o recálculo de estilo antes de religar as transições
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { root.classList.remove('theme-switching'); });
    });
    try { localStorage.setItem('theme', theme); } catch (e) {}
  });
})();
