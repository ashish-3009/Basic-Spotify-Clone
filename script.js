const cards = document.querySelectorAll(".card");
const player = document.getElementById("audioPlayer");

const playPause = document.getElementById("playPause");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const songName = document.getElementById("songName");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");

let currentSong = "";

/* Click card */
cards.forEach((card) => {
  card.addEventListener("click", () => {
    const song = card.dataset.song;

    currentSong = song;
    player.src = song;
    player.play();

    songName.innerText = card.innerText;
    playPause.innerText = "⏸";
  });
});

/* Play pause button */
playPause.addEventListener("click", () => {
  if (player.paused) {
    player.play();
    playPause.innerText = "⏸";
  } else {
    player.pause();
    playPause.innerText = "▶";
  }
});

/* Progress update */
player.addEventListener("timeupdate", () => {
  progress.value = (player.currentTime / player.duration) * 100 || 0;

  currentTimeEl.innerText = formatTime(player.currentTime);
  durationEl.innerText = formatTime(player.duration);
});

/* Seek */
progress.addEventListener("input", () => {
  player.currentTime = (progress.value / 100) * player.duration;
});

/* Volume */
volume.addEventListener("input", () => {
  player.volume = volume.value;
});

/* Time formatter */
function formatTime(time) {
  if (!time) return "0:00";
  const min = Math.floor(time / 60);
  const sec = Math.floor(time % 60)
    .toString()
    .padStart(2, "0");
  return `${min}:${sec}`;
}
