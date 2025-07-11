const msgEl = document.getElementById('message');
const chatBox = document.getElementById('chat-box');

document.getElementById('send-btn').onclick = async() => {
  const msg = msgEl.value.trim();
  if (!msg) return;
  addMessage('user', msg);
  msgEl.value = '';
  const resp = await fetch('/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:msg})});
  const data = await resp.json();
  addMessage('bot', data.response);
};

document.getElementById('clear-btn').onclick = async() => {
  await fetch('/clear', {method:'POST'});
  chatBox.innerHTML = '';
};

// Text-to-Speech
document.getElementById('tts-btn').onclick = () => {
  const last = chatBox.querySelector('.bot:last-child')?.innerText;
  if (!last) return;
  const u = new SpeechSynthesisUtterance(last);
  u.lang = "id-ID";
  speechSynthesis.speak(u);
};

// Speech-to-Text
const speech = new (window.SpeechRecognition||window.webkitSpeechRecognition)();
speech.lang = 'id-ID';
speech.onresult = e => msgEl.value = e.results[0][0].transcript;
document.getElementById('voice-btn').onclick = () => speech.start();

function addMessage(cls, text){
  const div = document.createElement('div');
  div.className = cls;
  div.innerText = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}
