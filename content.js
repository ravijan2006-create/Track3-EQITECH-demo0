// --- 1. FEATURE: SELECT TEXT TO SPEAK (AUDIO) ---
let floatingAudioBtn = null;

function createFloatingButton() {
  if (floatingAudioBtn) return;
  floatingAudioBtn = document.createElement('button');
  floatingAudioBtn.innerText = '🔊 Read';
  floatingAudioBtn.style.position = 'absolute';
  floatingAudioBtn.style.zIndex = '999999';
  floatingAudioBtn.style.backgroundColor = '#ff9f43';
  floatingAudioBtn.style.color = '#fff';
  floatingAudioBtn.style.border = 'none';
  floatingAudioBtn.style.padding = '6px 10px';
  floatingAudioBtn.style.borderRadius = '20px';
  floatingAudioBtn.style.cursor = 'pointer';
  floatingAudioBtn.style.fontSize = '12px';
  floatingAudioBtn.style.fontWeight = 'bold';
  floatingAudioBtn.style.boxShadow = '0px 2px 8px rgba(0,0,0,0.3)';
  floatingAudioBtn.style.display = 'none';

  floatingAudioBtn.addEventListener('mousedown', (e) => {
    e.preventDefault();
    const selectedText = window.getSelection().toString().trim();
    if (selectedText) {
      speakText(selectedText);
    }
  });

  document.body.appendChild(floatingAudioBtn);
}

document.addEventListener('mouseup', (e) => {
  createFloatingButton();
  const selectedText = window.getSelection().toString().trim();
  
  if (selectedText.length > 0) {
    const range = window.getSelection().getRangeAt(0).getBoundingClientRect();
    floatingAudioBtn.style.top = `${window.scrollY + range.top - 35}px`;
    floatingAudioBtn.style.left = `${window.scrollX + range.left}px`;
    floatingAudioBtn.style.display = 'block';
  } else {
    if (floatingAudioBtn) floatingAudioBtn.style.display = 'none';
  }
});

function speakText(text) {
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 1.0;
  utterance.pitch = 1.0;
  window.speechSynthesis.speak(utterance);
}

// --- 2. FEATURE: VOICE COMMANDS (SPEECH RECOGNITION) ---
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

function startVoiceRecognition() {
  if (!SpeechRecognition) {
    alert("Speech Recognition aapke browser me supported nahi hai.");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = 'en-US';
  recognition.interimResults = false;

  speakText("Listening for command...");

  recognition.onresult = (event) => {
    const command = event.results[0][0].transcript.toLowerCase().trim();
    console.log("Voice Command Received:", command);

    executeVoiceCommand(command);
  };

  recognition.onerror = (err) => {
    console.error("Speech Recognition Error:", err);
    speakText("Could not hear properly. Please try again.");
  };

  recognition.start();
}

function executeVoiceCommand(command) {
  if (command.startsWith("open") || command.startsWith("click")) {
    const targetQuery = command.replace(/^(open|click)\s+/, '').trim();
    
    const elements = document.querySelectorAll('a, h1, h2, h3, button');
    let matchedElement = null;

    for (let el of elements) {
      const elText = el.innerText.toLowerCase().trim();
      if (elText && elText.includes(targetQuery)) {
        matchedElement = el;
        break;
      }
    }

    if (matchedElement) {
      speakText(`Opening ${targetQuery}`);
      matchedElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => {
        matchedElement.click();
      }, 1000);
    } else {
      speakText(`Sorry, I could not find ${targetQuery} on this page.`);
    }
  } else {
    speakText("Say command starting with open or click.");
  }
}

// --- 3. LISTEN FOR MESSAGES FROM POPUP ---
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "START_VOICE_COMMAND") {
    startVoiceRecognition();
  } else if (request.action === "STOP_AUDIO") {
    window.speechSynthesis.cancel();
  }
});