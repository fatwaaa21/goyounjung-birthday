
"use strict";

// ============================================
// 1. PENGATURAN WEBSITE
// ============================================

const PASSWORD_ANSWER = "goyounjung";


// ============================================
// 2. DAFTAR LAGU
// ============================================

const songs = [
  {
    title: "Anything",
    artist: "",
    url: "https://www.youtube.com/watch?v=bJ_bF70PyDY",
    direct: false
  },
  {
    title: "Cinderella",
    artist: "",
    url: "https://www.youtube.com/watch?v=LNDRv0OPcGA",
    direct: true
  },
  {
    title: "To the Bone",
    artist: "Pamungkas",
    url: "https://www.youtube.com/watch?v=oIYWenB637c",
    direct: false
  },
  {
    title: "Heaven",
    artist: "Bryan Adams",
    url: "https://www.youtube.com/watch?v=3eT464L1YRA",
    direct: true
  }
];


// ============================================
// 3. MENGAMBIL ID VIDEO YOUTUBE
// ============================================

function getYouTubeId(url) {
  try {
    const parsed = new URL(url);

    if (parsed.hostname.includes("youtu.be")) {
      return parsed.pathname.split("/").filter(Boolean)[0];
    }

    if (parsed.hostname.includes("youtube.com")) {
      if (parsed.pathname === "/watch") {
        return parsed.searchParams.get("v");
      }

      if (parsed.pathname.startsWith("/embed/")) {
        return parsed.pathname.split("/")[2];
      }

      if (parsed.pathname.startsWith("/shorts/")) {
        return parsed.pathname.split("/")[2];
      }
    }
  } catch (error) {
    console.error("Link YouTube tidak valid:", error);
  }

  return null;
}


// ============================================
// 4. MENGAMBIL ELEMEN HTML
// ============================================

const screens = document.querySelectorAll(".screen");

const enterButton = document.getElementById("enter-button");
const secretAnswer = document.getElementById("secret-answer");
const gateError = document.getElementById("gate-error");

const songList = document.getElementById("song-list");
const player = document.getElementById("youtube-player");
const frame = document.getElementById("youtube-frame");
const vinyl = document.getElementById("vinyl");

const blowButton = document.getElementById("blow-button");


// ============================================
// 5. NAVIGASI HALAMAN
// ============================================

function showScreen(id) {
  screens.forEach(screen => {
    screen.classList.toggle("active", screen.id === id);
  });

  // Menghentikan video saat meninggalkan halaman lagu
  if (id !== "songs") {
    frame.src = "";
    vinyl.classList.remove("playing");
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


// ============================================
// 6. TOMBOL START / PASSWORD
// ============================================

function enterWebsite() {
  const answer = secretAnswer.value.trim().toLowerCase();

  if (answer === PASSWORD_ANSWER) {
    gateError.textContent = "";

    showScreen("home");

    launchConfetti(24);
  } else {
    gateError.textContent =
      "Hmm, belum tepat. Coba pikirkan lagi yaa ♡";

    secretAnswer.focus();
  }
}

enterButton.addEventListener("click", enterWebsite);

secretAnswer.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    enterWebsite();
  }
});


// ============================================
// 7. TOMBOL MENU KEJUTAN
// ============================================

document.querySelectorAll("[data-open]").forEach(button => {
  button.addEventListener("click", function() {
    const target = this.dataset.open;

    showScreen(target);
  });
});


// ============================================
// 8. TOMBOL KEMBALI
// ============================================

document.querySelectorAll("[data-back]").forEach(button => {
  button.addEventListener("click", function() {
    showScreen("home");
  });
});


// ============================================
// 9. MEMBUAT DAFTAR LAGU
// ============================================

function renderSongs() {
  songList.innerHTML = "";

  songs.forEach((song, index) => {
    const button = document.createElement("button");

    button.className = "song-item";
    button.type = "button";

    const musicIcon = document.createElement("span");
    musicIcon.textContent = "♫";

    const info = document.createElement("span");

    const title = document.createElement("b");
    title.textContent = song.title;

    const artist = document.createElement("small");
    artist.textContent = song.artist;

    info.appendChild(title);
    info.appendChild(artist);

    const playIcon = document.createElement("span");
    playIcon.textContent = "▶";

    button.appendChild(musicIcon);
    button.appendChild(info);
    button.appendChild(playIcon);

    button.addEventListener("click", function() {
      playSong(index);
    });

    songList.appendChild(button);
  });
}


// ============================================
// 10. MEMUTAR LAGU
// ============================================

function playSong(index) {
  const song = songs[index];

  if (!song) return;

  const videoId = getYouTubeId(song.url);

  if (!videoId) {
    alert("Link lagu tidak valid!");
    return;
  }

  // Menampilkan judul lagu
  const nowPlaying = document.getElementById("now-playing");

  nowPlaying.textContent = song.artist
    ? song.title + " — " + song.artist
    : song.title;

  // Memberikan tanda lagu yang dipilih
  document.querySelectorAll(".song-item").forEach((item, i) => {
    item.classList.toggle("selected", i === index);
  });

  // Cinderella dan Heaven dibuka langsung di YouTube
  if (song.direct) {
    frame.src = "";
    player.classList.add("hidden");
    vinyl.classList.remove("playing");

    window.open(
      song.url,
      "_blank",
      "noopener,noreferrer"
    );

    return;
  }

  // Lagu lainnya diputar melalui website
  frame.src =
    "https://www.youtube.com/embed/" +
    videoId +
    "?autoplay=1&rel=0";

  player.classList.remove("hidden");
  vinyl.classList.add("playing");
}


// Menampilkan playlist
renderSongs();


// ============================================
// 11. KUE ULANG TAHUN
// ============================================

blowButton.addEventListener("click", function() {
  if (blowButton.disabled) return;

  blowButton.disabled = true;

  blowButton.textContent =
    "Yeay! Wish sent to the universe ♡";

  // Mematikan lilin
  document.getElementById("flames").classList.add("hidden");

  // Mengganti tulisan
  document.getElementById("wish-instruction").textContent =
    "YAAAY! Lilinnya sudah padam! Semoga semua harapan baikmu jadi nyata, Goyounjung! 💗";

  // Confetti
  launchConfetti(75);

  // Memunculkan pesan rahasia
  setTimeout(function() {
    document
      .getElementById("secret-message")
      .classList.remove("hidden");
  }, 650);
});


// ============================================
// 12. ANIMASI CONFETTI
// ============================================

function launchConfetti(amount = 45) {
  const layer = document.getElementById("confetti-layer");

  const pieces = [
    "💗",
    "🎀",
    "✨",
    "🌸",
    "💕",
    "⭐"
  ];

  for (let i = 0; i < amount; i++) {
    const piece = document.createElement("span");

    piece.className = "confetti";

    piece.textContent =
      pieces[Math.floor(Math.random() * pieces.length)];

    piece.style.left = Math.random() * 100 + "vw";

    piece.style.fontSize =
      (12 + Math.random() * 15) + "px";

    piece.style.animationDelay =
      Math.random() * 1.2 + "s";

    layer.appendChild(piece);

    setTimeout(function() {
      piece.remove();
    }, 5000);
  }
}


// ============================================
// 13. MUSIK LATAR WEBSITE
// ============================================

// Kosongkan jika tidak menggunakan musik latar.
// Jika ingin menggunakan MP3, masukkan file ke folder assets.

const BACKGROUND_TRACK = "";

const audio = document.getElementById("background-music");
const musicToggle = document.getElementById("music-toggle");
const musicLabel = document.getElementById("music-label");

let musicPlaying = false;

// Mengatur file musik latar
if (BACKGROUND_TRACK) {
  audio.src = BACKGROUND_TRACK;
}

// Tombol musik latar
musicToggle.addEventListener("click", async function() {

  if (!BACKGROUND_TRACK) {
    musicLabel.textContent = "Pilih lagu di Songs";
    showScreen("songs");
    return;
  }

  try {
    if (musicPlaying) {
      audio.pause();

      musicPlaying = false;
      musicLabel.textContent = "Musik";

    } else {
      await audio.play();

      musicPlaying = true;
      musicLabel.textContent = "Pause";
    }

  } catch (error) {
    console.error("Musik gagal diputar:", error);

    musicLabel.textContent = "Tidak tersedia";
  }
});


// ============================================
// 14. SELESAI
// ============================================

console.log("Website Goyounjung berhasil dimuat! 💗");
