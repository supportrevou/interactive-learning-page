/* ========================================
   Progress Tracking Module (localStorage)
   ======================================== */
(function () {
  var STORAGE_KEY = 'workshop_progress';

  function createFreshState() {
    return {
      version: 1,
      lastVisited: null,
      chapters: {}
    };
  }

  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createFreshState();
      var data = JSON.parse(raw);
      if (!data || data.version !== 1) return createFreshState();
      return data;
    } catch (e) {
      return createFreshState();
    }
  }

  function save(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // localStorage full or unavailable
    }
  }

  function ensureChapter(state, chapterId) {
    if (!state.chapters[chapterId]) {
      state.chapters[chapterId] = { lessons: {}, quizScores: {} };
    }
    return state.chapters[chapterId];
  }

  window.Progress = {
    init: function () {
      return load();
    },

    markLessonComplete: function (chapterId, lessonId) {
      var state = load();
      var ch = ensureChapter(state, chapterId);
      ch.lessons[lessonId] = {
        completed: true,
        completedAt: new Date().toISOString()
      };
      save(state);
    },

    markLessonIncomplete: function (chapterId, lessonId) {
      var state = load();
      var ch = ensureChapter(state, chapterId);
      ch.lessons[lessonId] = { completed: false, completedAt: null };
      save(state);
    },

    isLessonComplete: function (chapterId, lessonId) {
      var state = load();
      var ch = state.chapters[chapterId];
      if (!ch || !ch.lessons[lessonId]) return false;
      return ch.lessons[lessonId].completed === true;
    },

    getChapterProgress: function (chapterId, totalLessons) {
      var state = load();
      var ch = state.chapters[chapterId];
      var completed = 0;
      if (ch && ch.lessons) {
        var keys = Object.keys(ch.lessons);
        for (var i = 0; i < keys.length; i++) {
          if (ch.lessons[keys[i]].completed) completed++;
        }
      }
      var total = totalLessons || 0;
      return {
        completed: completed,
        total: total,
        percent: total > 0 ? Math.round((completed / total) * 100) : 0
      };
    },

    getOverallProgress: function (chaptersList) {
      var totalLessons = 0;
      var completedLessons = 0;
      for (var i = 0; i < chaptersList.length; i++) {
        var ch = chaptersList[i];
        totalLessons += ch.lessonCount;
        var prog = this.getChapterProgress(ch.id, ch.lessonCount);
        completedLessons += prog.completed;
      }
      return {
        completed: completedLessons,
        total: totalLessons,
        percent: totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0
      };
    },

    saveQuizScore: function (chapterId, lessonId, score) {
      var state = load();
      var ch = ensureChapter(state, chapterId);
      ch.quizScores[lessonId] = score;
      save(state);
    },

    getQuizScore: function (chapterId, lessonId) {
      var state = load();
      var ch = state.chapters[chapterId];
      if (!ch || !ch.quizScores) return null;
      return ch.quizScores[lessonId] !== undefined ? ch.quizScores[lessonId] : null;
    },

    getLastVisited: function () {
      var state = load();
      return state.lastVisited;
    },

    setLastVisited: function (chapterId, lessonId) {
      var state = load();
      state.lastVisited = chapterId + '/' + lessonId;
      save(state);
    },

    reset: function () {
      localStorage.removeItem(STORAGE_KEY);
    }
  };
})();
