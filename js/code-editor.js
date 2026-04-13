/* ========================================
   Interactive Code Editor / Playground
   ======================================== */
(function () {
  window.CodeEditor = {
    // Initialize all tryit blocks on the page
    initAll: function () {
      var blocks = document.querySelectorAll('.tryit-editor');
      for (var i = 0; i < blocks.length; i++) {
        this.setupEditor(blocks[i]);
      }
    },

    // Setup tab key support for textarea
    setupEditor: function (textarea) {
      textarea.addEventListener('keydown', function (e) {
        if (e.key === 'Tab') {
          e.preventDefault();
          var start = this.selectionStart;
          var end = this.selectionEnd;
          this.value = this.value.substring(0, start) + '  ' + this.value.substring(end);
          this.selectionStart = this.selectionEnd = start + 2;
        }
      });
    },

    // Run code from a tryit block
    run: function (btn) {
      var block = btn.closest('.tryit-block');
      if (!block) return;

      var textarea = block.querySelector('.tryit-editor');
      var iframe = block.querySelector('.tryit-preview');
      if (!textarea || !iframe) return;

      var code = textarea.value;

      // Check if code contains full HTML document
      var hasDoctype = code.toLowerCase().indexOf('<!doctype') !== -1;
      var hasHtmlTag = code.toLowerCase().indexOf('<html') !== -1;

      var content;
      if (hasDoctype || hasHtmlTag) {
        content = code;
      } else {
        content = '<!DOCTYPE html><html><head><meta charset="UTF-8">' +
          '<style>body{font-family:system-ui,sans-serif;padding:16px;line-height:1.6;}</style>' +
          '</head><body>' + code + '</body></html>';
      }

      iframe.srcdoc = content;
      iframe.style.display = 'block';
    },

    // Reset editor to starter code
    reset: function (btn) {
      var block = btn.closest('.tryit-block');
      if (!block) return;

      var textarea = block.querySelector('.tryit-editor');
      if (!textarea) return;

      var starter = textarea.getAttribute('data-starter');
      if (starter !== null) {
        textarea.value = starter;
      }

      var iframe = block.querySelector('.tryit-preview');
      if (iframe) {
        iframe.srcdoc = '';
        iframe.style.display = 'none';
      }
    }
  };
})();
