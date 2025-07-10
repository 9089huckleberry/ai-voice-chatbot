const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();

recognition.lang = 'en-US';
recognition.interimResults = false;

const socket = io();

document.querySelector('button').addEventListener('click', () => {
  try {
    recognition.start();
  } catch (e) {
    console.warn('Speech recognition already started');
  }
});

recognition.addEventListener('result', (e) => {
  let text = e.results[e.results.length - 1][0].transcript;
  console.log('User said: ', text);
  socket.emit('chat message', text);
});

socket.on('bot reply', function(replyText) {
  console.log('Bot says: ', replyText);
  speak(replyText);
});

function speak(text) {
  const synth = window.speechSynthesis;
  const utterThis = new SpeechSynthesisUtterance(text);
  synth.speak(utterThis);
}
