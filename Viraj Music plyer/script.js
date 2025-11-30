
const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const titleEl = document.getElementById('title');
const artistEl = document.getElementById('artist');
const coverEl = document.getElementById('cover');
const progress = document.getElementById('progress');
const currentEl = document.getElementById('current');
const durationEl = document.getElementById('duration');
const playlistEl = document.getElementById('playlist');
const togglePlaylist = document.getElementById('togglePlaylist');
const themeToggle = document.getElementById('themeToggle');

let currentIndex = 0;

const songs = [
  { title: "Millionaire", artist: "Honey Singh", src: "assets/song1.mp3" },
  { title: "Jo Tere Sang", artist: "Mustafa Zahid", src: "assets/song2.mp3" },
  { title: "Dil Ka Jo Haal Hai", artist: "Shreya Ghoshal", src: "assets/song3.mp3" }
];

function buildPlaylist() {
  playlistEl.innerHTML = "";
  songs.forEach((song, index) => {
    const li = document.createElement("li");
    li.innerHTML = song.title + " - <small>" + song.artist + "</small>";
    li.addEventListener("click", () => {
      loadSong(index);
      playAudio();
    });
    playlistEl.appendChild(li);
  });
}

function loadSong(i) {
  currentIndex = i;
  const s = songs[i];
  audio.src = s.src;
  titleEl.textContent = s.title;
  artistEl.textContent = s.artist;
}

function playAudio() {
  audio.play();
  playBtn.textContent = "⏸";
}

function pauseAudio() {
  audio.pause();
  playBtn.textContent = "▶";
}

playBtn.onclick = () => audio.paused ? playAudio() : pauseAudio();
prevBtn.onclick = () => { currentIndex = (currentIndex - 1 + songs.length) % songs.length; loadSong(currentIndex); playAudio(); };
nextBtn.onclick = () => { currentIndex = (currentIndex + 1) % songs.length; loadSong(currentIndex); playAudio(); };

audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    progress.value = (audio.currentTime / audio.duration) * 100;
    currentEl.textContent = formatTime(audio.currentTime);
    durationEl.textContent = formatTime(audio.duration);
  }
});

progress.oninput = () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
};

function formatTime(sec) {
  let m = Math.floor(sec / 60);
  let s = Math.floor(sec % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

togglePlaylist.onclick = () => playlistEl.classList.toggle("hidden");

/* Theme Toggle */
themeToggle.onclick = () => {
  document.body.classList.toggle("theme-light");
  document.body.classList.toggle("theme-dark");
};

buildPlaylist();
loadSong(0);
