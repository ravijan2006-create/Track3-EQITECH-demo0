document.addEventListener('DOMContentLoaded', () => {
  
  // Theme Color Buttons Click Event
  document.querySelectorAll('button[data-bg]').forEach(button => {
    button.addEventListener('click', async () => {
      let bgColor = button.getAttribute('data-bg');
      let textColor = button.getAttribute('data-text');
      
      let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (tab && tab.id) {
        chrome.scripting.executeScript({
          target: { tabId: tab.id },
          func: applyPageTheme,
          args: [bgColor, textColor]
        });
      }
    });
  });

  // Bionic Reading Toggle Button
  const bionicBtn = document.getElementById('bionicBtn');
  if (bionicBtn) {
    bionicBtn.addEventListener('click', async () => {
      let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (tab && tab.id) {
        chrome.scripting.executeScript({
          target: { tabId: tab.id },
          func: toggleBionicReading
        });
      }
    });
  }

  // Voice Command Start Button
  const voiceCmdBtn = document.getElementById('voiceCmdBtn');
  if (voiceCmdBtn) {
    voiceCmdBtn.addEventListener('click', async () => {
      let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (tab && tab.id) {
        chrome.tabs.sendMessage(tab.id, { action: "START_VOICE_COMMAND" });
      }
    });
  }

  // Stop Audio Button
  const stopAudioBtn = document.getElementById('stopAudioBtn');
  if (stopAudioBtn) {
    stopAudioBtn.addEventListener('click', async () => {
      let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (tab && tab.id) {
        chrome.tabs.sendMessage(tab.id, { action: "STOP_AUDIO" });
      }
    });
  }

  // Reset Button Click Event
  const resetBtn = document.getElementById('resetBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', async () => {
      let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (tab && tab.id) {
        chrome.scripting.executeScript({
          target: { tabId: tab.id },
          func: resetPageTheme
        });
      }
    });
  }
});

function applyPageTheme(bgColor, textColor) {
  let styleTag = document.getElementById('extension-theme-style');
  if (!styleTag) {
    styleTag = document.createElement('style');
    styleTag.id = 'extension-theme-style';
    document.head.appendChild(styleTag);
  }
  styleTag.innerHTML = `
    @import url('https://fonts.googleapis.com/css2?family=Lexend:wght@400;600&display=swap');
    html, body, div, main, article, section, header, footer, table, tr, td, nav, aside, form {
      background-color: ${bgColor} !important;
    }
    *, p, h1, h2, h3, h4, h5, h6, span, a, li, td, th, label, div, b, i {
      color: ${textColor} !important;
      font-family: 'Lexend', sans-serif !important;
      letter-spacing: 0.12em !important;
      word-spacing: 0.28em !important;
      line-height: 2.0 !important;
    }
  `;
}

function toggleBionicReading() {
  if (document.body.dataset.bionic === "true") {
    document.querySelectorAll('b.bionic-prefix').forEach(el => {
      el.replaceWith(el.textContent);
    });
    document.body.dataset.bionic = "false";
    return;
  }

  document.body.dataset.bionic = "true";
  const ignoreTags = ['SCRIPT', 'STYLE', 'NOSCRIPT', 'IFRAME', 'OBJECT', 'INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'];
  
  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode: function(node) {
        if (ignoreTags.includes(node.parentNode.nodeName)) return NodeFilter.FILTER_REJECT;
        if (node.textContent.trim().length === 0) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    }
  );

  let textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);

  textNodes.forEach(node => {
    const words = node.textContent.split(/(\s+)/);
    const fragment = document.createDocumentFragment();

    words.forEach(word => {
      if (word.trim().length > 1) {
        const mid = Math.ceil(word.length / 2);
        const prefix = word.slice(0, mid);
        const suffix = word.slice(mid);

        const bTag = document.createElement('b');
        bTag.className = 'bionic-prefix';
        bTag.style.fontWeight = '900';
        bTag.textContent = prefix;

        fragment.appendChild(bTag);
        if (suffix) fragment.appendChild(document.createTextNode(suffix));
      } else {
        fragment.appendChild(document.createTextNode(word));
      }
    });

    node.parentNode.replaceChild(fragment, node);
  });
}

function resetPageTheme() {
  let styleTag = document.getElementById('extension-theme-style');
  if (styleTag) styleTag.remove();
  if (document.body.dataset.bionic === "true") {
    document.querySelectorAll('b.bionic-prefix').forEach(el => {
      el.replaceWith(el.textContent);
    });
    document.body.dataset.bionic = "false";
  }
}