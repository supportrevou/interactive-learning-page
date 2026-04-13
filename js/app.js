/* ========================================
   Main Application — Dashboard & Content Renderer
   ======================================== */
(function () {
  // ---- Dashboard Rendering ----
  function renderDashboard() {
    var grid = document.getElementById('chapter-grid');
    if (!grid) return;

    var overall = Progress.getOverallProgress(CHAPTER_LIST);

    // Update progress circle
    updateProgressCircle(overall.percent);
    updateProgressDetail(overall);

    // Render chapter cards
    var html = '';
    for (var i = 0; i < CHAPTER_LIST.length; i++) {
      var ch = CHAPTER_LIST[i];
      var prog = Progress.getChapterProgress(ch.id, ch.lessonCount);
      html += renderChapterCard(ch, prog);
    }
    grid.innerHTML = html;
  }

  function updateProgressCircle(percent) {
    var ring = document.getElementById('progress-ring');
    if (!ring) return;
    // circumference = 2 * PI * 40 = 251.2
    var circumference = 251.2;
    var offset = circumference - (percent / 100) * circumference;
    ring.style.strokeDashoffset = offset;

    var label = document.getElementById('progress-percent');
    if (label) label.textContent = percent + '%';
  }

  function updateProgressDetail(overall) {
    var detail = document.getElementById('progress-detail');
    var continueBtn = document.getElementById('continue-btn');
    var startBtn = document.getElementById('start-btn');

    if (overall.completed === 0) {
      if (detail) detail.textContent = 'Mulai perjalananmu menjadi web developer!';
      if (continueBtn) continueBtn.style.display = 'none';
      if (startBtn) startBtn.style.display = '';
    } else {
      if (detail) detail.textContent = overall.completed + ' dari ' + overall.total + ' pelajaran selesai';
      if (startBtn) startBtn.style.display = 'none';
      if (continueBtn) {
        continueBtn.style.display = '';
        var last = Progress.getLastVisited();
        if (last) {
          continueBtn.href = 'chapters/chapter.html#' + last;
        }
      }
    }
  }

  function renderChapterCard(ch, prog) {
    var statusBadge = '';
    var progressFillClass = '';
    if (prog.percent === 100) {
      statusBadge = '<span class="badge badge-complete">Selesai</span>';
      progressFillClass = ' complete';
    } else if (prog.completed > 0) {
      statusBadge = '<span class="badge badge-progress">Sedang Berjalan</span>';
    } else {
      statusBadge = '<span class="badge badge-pending">Belum Mulai</span>';
    }

    return '<a class="chapter-card" href="chapters/chapter.html#' + ch.id + '">' +
      '<div class="chapter-card-header">' +
        '<div class="chapter-icon ' + ch.icon + '">' + ch.iconEmoji + '</div>' +
        '<div class="chapter-card-info">' +
          '<span class="chapter-number">Bab ' + ch.number + '</span>' +
          '<h3>' + ch.title + '</h3>' +
        '</div>' +
      '</div>' +
      '<p class="chapter-card-desc">' + ch.description + '</p>' +
      '<div class="chapter-card-footer">' +
        '<div class="progress-bar"><div class="progress-bar-fill' + progressFillClass + '" style="width:' + prog.percent + '%"></div></div>' +
        '<span class="chapter-lesson-count">' + prog.completed + '/' + ch.lessonCount + '</span>' +
        statusBadge +
      '</div>' +
    '</a>';
  }

  // ---- Chapter Page Rendering ----

  // Load chapter data dynamically by adding a script tag
  function loadChapterData(chapterId, callback) {
    if (window.CHAPTERS[chapterId]) {
      callback(window.CHAPTERS[chapterId]);
      return;
    }

    var script = document.createElement('script');
    script.src = '../data/chapters/' + chapterId + '.js';
    script.onload = function () {
      callback(window.CHAPTERS[chapterId] || null);
    };
    script.onerror = function () {
      callback(null);
    };
    document.head.appendChild(script);
  }

  // Render chapter overview (lesson list)
  function renderChapterOverview(chapterId) {
    loadChapterData(chapterId, function (chapter) {
      if (!chapter) {
        document.querySelector('.main-content .content-body').innerHTML =
          '<p>Chapter tidak ditemukan.</p>';
        return;
      }

      var contentBody = document.querySelector('.content-body');
      if (!contentBody) return;

      var html = '<h1>' + chapter.title + '</h1>' +
        '<p class="text-muted mb-lg">' + chapter.description + '</p>' +
        '<ul class="lesson-list">';

      for (var i = 0; i < chapter.lessons.length; i++) {
        var lesson = chapter.lessons[i];
        var isComplete = Progress.isLessonComplete(chapterId, lesson.id);
        html += '<a class="lesson-list-item' + (isComplete ? ' completed' : '') + '" ' +
          'href="#' + chapterId + '/' + lesson.id + '">' +
          '<span class="lesson-number">' + (isComplete ? '&#10003;' : (i + 1)) + '</span>' +
          '<span class="lesson-title">' + lesson.title + '</span>' +
        '</a>';
      }

      html += '</ul>';
      contentBody.innerHTML = html;

      // Update sidebar
      renderSidebar(chapterId, chapter, null);
      updateBreadcrumb(chapter.title, null);
    });
  }

  // Render a specific lesson
  function renderLesson(chapterId, lessonId) {
    loadChapterData(chapterId, function (chapter) {
      if (!chapter) return;

      var lesson = null;
      var lessonIndex = -1;
      for (var i = 0; i < chapter.lessons.length; i++) {
        if (chapter.lessons[i].id === lessonId) {
          lesson = chapter.lessons[i];
          lessonIndex = i;
          break;
        }
      }

      if (!lesson) {
        document.querySelector('.content-body').innerHTML =
          '<p>Pelajaran tidak ditemukan.</p>';
        return;
      }

      Progress.setLastVisited(chapterId, lessonId);
      renderSidebar(chapterId, chapter, lessonId);
      updateBreadcrumb(chapter.title, lesson.title);

      var contentBody = document.querySelector('.content-body');
      if (!contentBody) return;

      var html = '<h1>' + lesson.title + '</h1>';

      // Render content blocks
      for (var j = 0; j < lesson.content.length; j++) {
        html += renderContentBlock(lesson.content[j], chapterId, lessonId, j);
      }

      // Mark complete button
      var isComplete = Progress.isLessonComplete(chapterId, lessonId);
      html += '<div class="mark-complete-section">';
      if (isComplete) {
        html += '<p>&#10003; Pelajaran ini sudah selesai!</p>';
        html += '<button class="btn btn-secondary" onclick="App.toggleComplete(\'' +
          chapterId + '\',\'' + lessonId + '\', false)">Tandai Belum Selesai</button>';
      } else {
        html += '<p>Sudah paham materi ini?</p>';
        html += '<button class="btn btn-success btn-lg" onclick="App.toggleComplete(\'' +
          chapterId + '\',\'' + lessonId + '\', true)">Tandai Selesai &#10003;</button>';
      }
      html += '</div>';

      // Prev/Next navigation
      html += renderLessonNav(chapterId, chapter, lessonIndex);

      contentBody.innerHTML = html;

      // Initialize interactive components after DOM is ready
      if (window.CodeEditor) CodeEditor.initAll();
      if (window.Quiz) Quiz.initAll();

      // Scroll to top
      window.scrollTo(0, 0);
    });
  }

  function renderContentBlock(block, chapterId, lessonId, index) {
    switch (block.type) {
      case 'text':
        return '<div class="content-text">' + block.value + '</div>';

      case 'code':
        var lang = block.language || '';
        return '<div class="code-block">' +
          '<div class="code-block-header">' +
            '<span>' + lang.toUpperCase() + '</span>' +
            '<button class="copy-btn" onclick="App.copyCode(this)">Salin</button>' +
          '</div>' +
          '<pre><code>' + escapeHtml(block.value) + '</code></pre>' +
        '</div>';

      case 'tryit':
        return '<div class="tryit-block" data-index="' + index + '">' +
          '<div class="tryit-header">' +
            '<span>&#9998; Coba Sendiri</span>' +
            '<span class="tryit-instruction">' + (block.instruction || '') + '</span>' +
          '</div>' +
          '<div class="tryit-body">' +
            '<textarea class="tryit-editor" data-starter="' + escapeAttr(block.starterCode || '') + '">' +
              escapeHtml(block.starterCode || '') +
            '</textarea>' +
            '<div class="tryit-actions">' +
              '<button class="btn btn-primary btn-sm" onclick="CodeEditor.run(this)">&#9654; Jalankan</button>' +
              '<button class="btn btn-secondary btn-sm" onclick="CodeEditor.reset(this)">&#8634; Reset</button>' +
            '</div>' +
            '<iframe class="tryit-preview" sandbox="allow-scripts"></iframe>' +
          '</div>' +
        '</div>';

      case 'info':
        return '<div class="callout callout-info">' +
          '<div class="callout-title">&#9432; Info</div>' +
          '<div>' + block.value + '</div>' +
        '</div>';

      case 'warning':
        return '<div class="callout callout-warning">' +
          '<div class="callout-title">&#9888; Perhatian</div>' +
          '<div>' + block.value + '</div>' +
        '</div>';

      case 'quiz':
        return '<div class="quiz-block" data-correct="' + block.correct + '" data-chapter="' +
          chapterId + '" data-lesson="' + lessonId + '">' +
          '<div class="quiz-question">' + block.question + '</div>' +
          '<div class="quiz-options">' +
            renderQuizOptions(block.options) +
          '</div>' +
          '<div class="quiz-feedback"></div>' +
        '</div>';

      case 'image':
        return '<div class="content-image"><img src="' + block.src + '" alt="' +
          (block.alt || '') + '"><p class="text-muted text-center mt-sm">' +
          (block.caption || '') + '</p></div>';

      default:
        return '';
    }
  }

  function renderQuizOptions(options) {
    var html = '';
    for (var i = 0; i < options.length; i++) {
      html += '<button class="quiz-option" data-index="' + i + '" onclick="Quiz.answer(this)">' +
        options[i] + '</button>';
    }
    return html;
  }

  function renderLessonNav(chapterId, chapter, currentIndex) {
    var prev = currentIndex > 0 ? chapter.lessons[currentIndex - 1] : null;
    var next = currentIndex < chapter.lessons.length - 1 ? chapter.lessons[currentIndex + 1] : null;

    // Find next chapter if at end
    var nextChapter = null;
    if (!next) {
      for (var i = 0; i < CHAPTER_LIST.length; i++) {
        if (CHAPTER_LIST[i].id === chapterId && i < CHAPTER_LIST.length - 1) {
          nextChapter = CHAPTER_LIST[i + 1];
          break;
        }
      }
    }

    var html = '<div class="lesson-nav">';

    if (prev) {
      html += '<a class="lesson-nav-btn" href="#' + chapterId + '/' + prev.id + '">' +
        '<span>&larr;</span><div><span class="direction">Sebelumnya</span><br>' +
        prev.title + '</div></a>';
    } else {
      html += '<a class="lesson-nav-btn" href="#' + chapterId + '">' +
        '<span>&larr;</span><div><span class="direction">Kembali</span><br>Daftar Pelajaran</div></a>';
    }

    if (next) {
      html += '<a class="lesson-nav-btn" href="#' + chapterId + '/' + next.id + '">' +
        '<div><span class="direction">Selanjutnya</span><br>' +
        next.title + '</div><span>&rarr;</span></a>';
    } else if (nextChapter) {
      html += '<a class="lesson-nav-btn" href="#' + nextChapter.id + '">' +
        '<div><span class="direction">Bab Selanjutnya</span><br>' +
        nextChapter.title + '</div><span>&rarr;</span></a>';
    } else {
      html += '<div></div>';
    }

    html += '</div>';
    return html;
  }

  // ---- Sidebar ----
  function renderSidebar(chapterId, chapter, activeLessonId) {
    var nav = document.querySelector('.sidebar-nav');
    if (!nav) return;

    var html = '<div class="sidebar-chapter-title">Bab ' + chapter.number + ': ' + chapter.title + '</div>';

    for (var i = 0; i < chapter.lessons.length; i++) {
      var lesson = chapter.lessons[i];
      var isComplete = Progress.isLessonComplete(chapterId, lesson.id);
      var isActive = lesson.id === activeLessonId;

      html += '<a class="sidebar-lesson' + (isActive ? ' active' : '') +
        (isComplete ? ' completed' : '') + '" href="#' + chapterId + '/' + lesson.id + '">' +
        '<span class="lesson-check' + (isComplete ? ' done' : '') + '">' +
          (isComplete ? '&#10003;' : (i + 1)) +
        '</span>' +
        '<span>' + lesson.title + '</span>' +
      '</a>';
    }

    nav.innerHTML = html;
  }

  function updateBreadcrumb(chapterTitle, lessonTitle) {
    var breadcrumb = document.querySelector('.breadcrumb');
    if (!breadcrumb) return;

    var html = '<a href="../index.html">Beranda</a><span class="separator">/</span>';
    if (lessonTitle) {
      html += '<a href="#" onclick="history.back();return false;">' + chapterTitle +
        '</a><span class="separator">/</span><span>' + lessonTitle + '</span>';
    } else {
      html += '<span>' + chapterTitle + '</span>';
    }
    breadcrumb.innerHTML = html;
  }

  // ---- Utilities ----
  function escapeHtml(text) {
    var div = document.createElement('div');
    div.appendChild(document.createTextNode(text));
    return div.innerHTML;
  }

  function escapeAttr(text) {
    return text.replace(/&/g, '&amp;').replace(/"/g, '&quot;')
      .replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // ---- Public API ----
  window.App = {
    renderDashboard: renderDashboard,
    renderChapterOverview: renderChapterOverview,
    renderLesson: renderLesson,

    copyCode: function (btn) {
      var pre = btn.closest('.code-block').querySelector('pre code');
      if (!pre) return;
      var text = pre.textContent;
      navigator.clipboard.writeText(text).then(function () {
        btn.textContent = 'Tersalin!';
        setTimeout(function () { btn.textContent = 'Salin'; }, 1500);
      });
    },

    toggleComplete: function (chapterId, lessonId, complete) {
      if (complete) {
        Progress.markLessonComplete(chapterId, lessonId);
      } else {
        Progress.markLessonIncomplete(chapterId, lessonId);
      }
      // Re-render current lesson
      renderLesson(chapterId, lessonId);
    }
  };

  // ---- Init (Dashboard only) ----
  document.addEventListener('DOMContentLoaded', function () {
    if (document.getElementById('chapter-grid')) {
      renderDashboard();
    }
  });
})();
