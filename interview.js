const questions = [
  { q: "What is JavaScript?", a: "JavaScript is a programming language used for web development." },
  { q: "What is a closure?", a: "A closure is a function that has access to its outer function scope even after the outer function has returned." },
  { q: "Explain event bubbling.", a: "Event bubbling is the propagation of an event from the target element up through the DOM tree." }
];
let current = 0;
let userTranscript = '';

const questionEl = document.getElementById('question');
const ttsBtn = document.getElementById('tts-btn');
const recordBtn = document.getElementById('record-btn');
const stopBtn = document.getElementById('stop-btn');
const submitBtn = document.getElementById('submit-btn');
const feedbackEl = document.getElementById('feedback');
const nextBtn = document.getElementById('next-btn');

function showQuestion() {
  questionEl.textContent = questions[current].q;
  feedbackEl.textContent = '';
  nextBtn.style.display = 'none';
  submitBtn.disabled = true;
  stopBtn.disabled = true;
  recordBtn.disabled = false;
}

showQuestion();

ttsBtn.onclick = () => {
  const utter = new window.SpeechSynthesisUtterance(questions[current].q);
  window.speechSynthesis.speak(utter);
};

// Speech Recognition (Web Speech API)
let recognition;
if ('webkitSpeechRecognition' in window) {
  recognition = new webkitSpeechRecognition();
} else if ('SpeechRecognition' in window) {
  recognition = new SpeechRecognition();
}
if (recognition) {
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recordBtn.onclick = () => {
    userTranscript = '';
    feedbackEl.textContent = 'Recording...';
    recordBtn.disabled = true;
    stopBtn.disabled = false;
    submitBtn.disabled = true;
    recognition.start();
  };
  stopBtn.onclick = () => {
    recognition.stop();
    stopBtn.disabled = true;
    recordBtn.disabled = false;
  };
  recognition.onresult = (event) => {
    userTranscript = event.results[0][0].transcript;
    feedbackEl.textContent = 'Recorded: ' + userTranscript;
    submitBtn.disabled = false;
  };
  recognition.onerror = (event) => {
    feedbackEl.textContent = 'Error: ' + event.error;
    recordBtn.disabled = false;
    stopBtn.disabled = true;
  };
} else {
  recordBtn.disabled = true;
  stopBtn.disabled = true;
  feedbackEl.textContent = 'Speech recognition not supported in this browser.';
}

submitBtn.onclick = () => {
  const correct = questions[current].a.toLowerCase();
  const userAns = userTranscript.toLowerCase();
  if (userAns.includes(correct.substring(0, 10))) { // simple check
    feedbackEl.textContent = '✅ Correct! Moving to next question...';
    const utter = new window.SpeechSynthesisUtterance('Answer is right!');
    window.speechSynthesis.speak(utter);
    nextBtn.style.display = 'inline-block';
  } else {
    feedbackEl.innerHTML = '❌ Incorrect.<br>Correct answer: ' + questions[current].a;
    const utter = new window.SpeechSynthesisUtterance('That is not correct. The correct answer is: ' + questions[current].a);
    window.speechSynthesis.speak(utter);
    nextBtn.style.display = 'inline-block';
  }
  submitBtn.disabled = true;
};

nextBtn.onclick = () => {
  current++;
  if (current < questions.length) {
    showQuestion();
  } else {
    questionEl.textContent = 'Interview complete!';
    feedbackEl.textContent = '';
    ttsBtn.disabled = true;
    recordBtn.disabled = true;
    stopBtn.disabled = true;
    submitBtn.disabled = true;
    nextBtn.style.display = 'none';
  }
};