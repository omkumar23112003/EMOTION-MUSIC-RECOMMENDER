let video, canvas, ctx;
const emotions = ['happy', 'sad', 'angry', 'fearful', 'surprised', 'neutral'];
const emotionMap = {
  happy: 'Happy',
  sad: 'Sad',
  angry: 'Angry',
  fearful: 'Fearful',
  surprised: 'Surprised',
  neutral: 'Neutral'
};

const hindiPunjabiSongs = {
  happy: [
    { title: "Kesariya (Hindi)", artist: "Arijit Singh", link: "https://youtu.be/BddP6PYo2gs" },
    { title: "Brown Munde (Punjabi)", artist: "AP Dhillon", link: "https://youtu.be/6Av2pV9YZqM" },
    { title: "Lamberghini (Punjabi)", artist: "The Doorbeen", link: "https://youtu.be/akh6QSc5ywc" },
    { title: "Uptown Funk (Hindi Remix)", artist: "Mark Ronson ft. Bruno Mars", link: "#" },
    { title: "Morni Banke (Punjabi)", artist: "Guru Randhawa", link: "https://youtu.be/UxE2-UUz7vA" },
    { title: "Ghungroo (Hindi)", artist: "Arijit Singh", link: "https://youtu.be/aK066Jm8pnQ" },
    { title: "3 Peg (Punjabi)", artist: "Sharry Mann", link: "https://youtu.be/vUZhug3arZo" },
    { title: "Malang (Hindi)", artist: "Ved Sharma", link: "https://youtu.be/3KCoYDskkA4" },
    { title: "Excuses (Punjabi)", artist: "AP Dhillon", link: "https://youtu.be/_8zFhL3pAOo" },
    { title: "Kala Chashma (Punjabi/Hindi)", artist: "Neha Kakkar", link: "https://youtu.be/K2uR59QDZ6U" }
  ],
  sad: [
    { title: "Tujhe Kitna Chahne Lage (Hindi)", artist: "Arijit Singh", link: "https://youtu.be/txFEdM8tZFg" },
    { title: "Soch (Punjabi)", artist: "Hardy Sandhu", link: "https://youtu.be/t6QtSBDtt7w" },
    { title: "Bewafa (Punjabi)", artist: "Imran Khan", link: "https://youtu.be/eGn2Z5EjZoc" },
    { title: "Jeene Bhi De (Hindi)", artist: "Mohit Chauhan", link: "https://youtu.be/v3KSc-9bn8I" },
    { title: "Tere Bin (Punjabi)", artist: "Rahat Fateh Ali Khan", link: "https://youtu.be/CSqEZat9TXE" },
    { title: "Agar Tum Saath Ho (Hindi)", artist: "Alka Yagnik, Arijit Singh", link: "https://youtu.be/Umqb9KENgmk" },
    { title: "Yaari (Punjabi)", artist: "Garry Sandhu", link: "https://youtu.be/eMp3zTJ7ebQ" },
    { title: "Phir Mohabbat (Hindi)", artist: "Arijit Singh", link: "https://youtu.be/ba5TjHhP0_o" },
    { title: "Ranjha (Punjabi)", artist: "B Praak", link: "https://youtu.be/BBMJ3BOTx7k" },
    { title: "Hamari Adhuri Kahani (Hindi)", artist: "Arijit Singh", link: "https://youtu.be/K7zrynAdZOo" }
  ]
};

document.addEventListener('DOMContentLoaded', () => {
  video = document.getElementById('video');
  canvas = document.getElementById('canvas');
  ctx = canvas.getContext('2d');
  startBtn = document.getElementById('startBtn');
  captureBtn = document.getElementById('captureBtn');
  resetBtn = document.getElementById('resetBtn');
  resultBox = document.getElementById('result-box');
  songsSection = document.getElementById('songs-section');

  startBtn.addEventListener('click', startCamera);
  captureBtn.addEventListener('click', captureEmotion);
  resetBtn.addEventListener('click', resetApp);

  loadModel();

  // Hide result & songs initially
  resultBox.innerHTML = '';
  songsSection.innerHTML = '';
});

function loadModel() {
  startBtn.textContent = 'Loading Model...';
  startBtn.disabled = true;

  // Simulate async model loading
  setTimeout(() => {
    startBtn.textContent = 'Start Camera';
    startBtn.disabled = false;
  }, 1700);
}

function startCamera() {
  navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 } })
    .then((stream) => {
      video.srcObject = stream;
      startBtn.disabled = true;
      captureBtn.disabled = false;
    })
    .catch(() => alert('Camera access denied!'));
}

function captureEmotion() {
  captureBtn.disabled = true;
  resetBtn.disabled = true;
  resultBox.innerHTML = `
    <div class="loading">
      <div class="spinner"></div>
      <p>Analyzing your emotion...</p>
    </div>`;

  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  setTimeout(() => {
    const detected = simulateEmotionDetection();
    displayResult(detected);
    resetBtn.disabled = false;
  }, 1900);
}

function simulateEmotionDetection() {
  const idx = Math.floor(Math.random() * emotions.length);
  const emotion = emotions[idx];
  const confidences = {};
  emotions.forEach(e =>
    (confidences[e] = (e === emotion ? (Math.random() * 0.3 + 0.7).toFixed(2) : (Math.random() * 0.3).toFixed(2)))
  );
  return { emotion, confidences };
}

function displayResult({ emotion, confidences }) {
  resultBox.innerHTML = `
    <span class="result-emotion">${emotionMap[emotion]}</span>
    ${Object.entries(confidences).map(([e, c]) => `
      <div class="confidence-row">
        <span class="emotion-label">${emotionMap[e]}:</span>
        <div class="confidence-bar-container">
          <div class="confidence-bar" style="width: ${c * 100}%"></div>
          <span class="confidence-value">${c}</span>
        </div>
      </div>
    `).join('')}
  `;
  displaySongs(emotion);
}

function displaySongs(emotion) {
  const songs = hindiPunjabiSongs[emotion] || hindiPunjabiSongs['neutral'] || [];
  songsSection.innerHTML = `
    <div class="songs-section-title">Recommended Hindi & Punjabi Songs</div>
    <div class="songs-container">
      ${songs.map(song => `
        <div class="song-card">
          <div class="song-title">${song.title}</div>
          <div class="song-artist">${song.artist}</div>
          <a class="song-link" href="${song.link}" target="_blank" rel="noopener noreferrer">
            Listen <i class="fas fa-external-link-alt"></i>
          </a>
        </div>
      `).join('')}
    </div>
  `;
}

function resetApp() {
  resultBox.innerHTML = '';
  songsSection.innerHTML = '';
  startBtn.disabled = false;
  captureBtn.disabled = true;
  resetBtn.disabled = true;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (video.srcObject) {
    video.srcObject.getTracks().forEach(track => track.stop());
    video.srcObject = null;
  }
}









