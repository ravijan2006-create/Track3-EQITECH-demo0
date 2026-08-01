# Track3_EQITECH - Accessibility, Bionic & Voice Reader Chrome Extension

An all-in-one web accessibility extension built for users with reading difficulties, visual impairments, or dynamic layout preferences. It combines customized VIBGYOR themes, Lexend visual font styling, Bionic Reading transformation, selected text-to-speech audio, and hands-free voice command navigation.

---

## 📌 Problem Statement & Solution

* **Problem:** Standard web pages often lack essential accessibility features for dyslexic users, visually impaired individuals who rely on speech, or users sensitive to poor color contrast. Traditional screen readers can also be overwhelming for quick page navigation.
* **Solution:** A Chrome Extension (Manifest V3) providing custom high-contrast VIBGYOR/Night modes, Bionic Reading logic for faster visual parsing, floating selected text-to-speech reading, and intuitive voice command page navigation.

---

## 🔄 Workflow Flowchart

Below is the complete architectural workflow diagram explaining how the prototype processes user actions and DOM manipulations:

```mermaid
flowchart TD
    A[User Opens Webpage] --> B[Chrome Extension Loaded]
    
    %% Feature 1: Theme
    B --> C{User Selects Feature in Popup}
    C -->|Choose Color/Mode| D[popup.js triggers executeScript]
    D --> E[Inject CSS Theme into DOM]
    E --> F[Webpage Background & Font Lexend Applied]
    
    %% Feature 2: Bionic
    C -->|Click Toggle Bionic| G[Execute Bionic Function]
    G --> H[Parse Text Nodes & Wrap Half Words in bold tags]
    H --> I[Webpage Text Converted to Bionic Reading]

    %% Feature 3: Selected Text Audio
    B -->|Select Text on Page| J[content.js Mouseup Listener]
    J --> K[Show Floating 🔊 Read Button]
    K --> L[Click Read Button]
    L --> M[Browser SpeechSynthesis Utterance Speaks Selected Text]

    %% Feature 4: Voice Navigation
    C -->|Click Start Voice Command| N[Send Message to content.js]
    N --> O[Web Speech API Recognition Listens]
    O --> P[Parse Voice Command e.g. Open/Click]
    P --> Q[Match Query with DOM Elements Links/Buttons]
    Q --> R[Scroll to Element & Trigger Click]




✨ Key Features
🎨 VIBGYOR & Special Modes: One-click switching between Violet, Indigo, Blue, Green, Yellow, Orange, Red, and Dark/Night high-contrast themes using the Lexend reading font.

⚡ Bionic Reading Engine: Dynamically transforms page text nodes by bolding the initial characters of every word to facilitate faster visual scanning.

🔊 Selected Text-to-Speech: Highlighting any text snippet triggers a floating reader button that leverages browser speech synthesis for immediate reading.

🎙️ Voice-Controlled Navigation: Speech recognition engine that captures user commands (e.g., "Open About Us", "Click Contact") to automatically scroll and trigger link clicks hands-free.




🛠️ Architecture & Tech Stack
Manifest Version: Chrome Extension Manifest V3

Frontend UI: HTML5, CSS3, JavaScript (ES6)

Web APIs Integrated:

chrome.scripting API (Dynamic Script & CSS Injections)

chrome.runtime / chrome.tabs (Inter-script Messaging)

Web Speech API (SpeechSynthesis & webkitSpeechRecognition)



📁 Project Directory Structure
voice/
├── manifest.json       # Extension configuration & permissions
├── popup.html          # Extension Popup UI layout
├── popup.js            # UI handlers & background execution logic
├── content.js          # Injected script for text selection & speech recognition
└── README.md           # Documentation & Workflow Flowchart


🚀 How to Install and Test
Clone or download this repository to your local system.

Open Google Chrome and navigate to chrome://extensions/.

Enable Developer mode in the top-right corner.

Click Load unpacked and select the extension folder containing manifest.json.

Open any standard webpage (e.g., Wikipedia) and test the visual themes, Bionic reading, selection TTS, or voice commands!