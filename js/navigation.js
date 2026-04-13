/* ========================================
   Navigation — Hash-based routing for chapter pages
   ======================================== */
(function () {
  function handleRoute() {
    var hash = location.hash.slice(1); // e.g. "01-pengenalan-html/apa-itu-html"
    if (!hash) return;

    var parts = hash.split('/');
    var chapterId = parts[0];
    var lessonId = parts[1] || null;

    if (lessonId) {
      App.renderLesson(chapterId, lessonId);
    } else {
      App.renderChapterOverview(chapterId);
    }
  }

  // Sidebar toggle for mobile
  function initMobileNav() {
    var hamburger = document.querySelector('.hamburger');
    var sidebar = document.querySelector('.sidebar');
    var overlay = document.querySelector('.sidebar-overlay');

    if (!hamburger || !sidebar) return;

    hamburger.addEventListener('click', function () {
      sidebar.classList.toggle('open');
      if (overlay) overlay.style.display = sidebar.classList.contains('open') ? 'block' : 'none';
    });

    if (overlay) {
      overlay.addEventListener('click', function () {
        sidebar.classList.remove('open');
        overlay.style.display = 'none';
      });
    }

    // Close sidebar on lesson click (mobile)
    sidebar.addEventListener('click', function (e) {
      if (e.target.closest('.sidebar-lesson') && window.innerWidth < 1024) {
        sidebar.classList.remove('open');
        if (overlay) overlay.style.display = 'none';
      }
    });
  }

  // Init
  document.addEventListener('DOMContentLoaded', function () {
    // Only run on chapter page
    if (!document.querySelector('.chapter-layout')) return;

    initMobileNav();
    handleRoute();
  });

  window.addEventListener('hashchange', handleRoute);
})();
