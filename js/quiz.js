/* ========================================
   Quiz Engine
   ======================================== */
(function () {
  window.Quiz = {
    initAll: function () {
      // Quiz blocks are already rendered, nothing extra to init
    },

    answer: function (btn) {
      var block = btn.closest('.quiz-block');
      if (!block) return;

      // Prevent re-answering
      if (block.classList.contains('answered')) return;
      block.classList.add('answered');

      var correctIndex = parseInt(block.getAttribute('data-correct'), 10);
      var selectedIndex = parseInt(btn.getAttribute('data-index'), 10);
      var isCorrect = selectedIndex === correctIndex;

      // Disable all options
      var options = block.querySelectorAll('.quiz-option');
      for (var i = 0; i < options.length; i++) {
        options[i].classList.add('disabled');
        if (parseInt(options[i].getAttribute('data-index'), 10) === correctIndex) {
          options[i].classList.add('correct');
        }
      }

      // Mark selected as incorrect if wrong
      if (!isCorrect) {
        btn.classList.add('incorrect');
      }

      // Show feedback
      var feedback = block.querySelector('.quiz-feedback');
      if (feedback) {
        feedback.classList.add('show');
        if (isCorrect) {
          feedback.classList.add('correct');
          feedback.textContent = '✓ Benar! Jawaban yang tepat.';
        } else {
          feedback.classList.add('incorrect');
          feedback.textContent = '✗ Kurang tepat. Jawaban yang benar sudah ditandai di atas.';
        }
      }

      // Save quiz score
      var chapterId = block.getAttribute('data-chapter');
      var lessonId = block.getAttribute('data-lesson');
      if (chapterId && lessonId) {
        Progress.saveQuizScore(chapterId, lessonId, isCorrect ? 1 : 0);
      }
    }
  };
})();
