// Lista de audios desde la carpeta "musictoda"
const audioFiles = [
  "musictoda/audio1.mp3",
  "musictoda/audio2.mp3",
  "musictoda/audio3.mp3",
  "musictoda/audio4.mp3",
  "musictoda/audio5.mp3",
  "musictoda/audio6.mp3",
  "musictoda/audio7.mp3",
  "musictoda/audio8.mp3",
  "musictoda/audio9.mp3",
  "musictoda/audio10.mp3",
  "musictoda/audio11.mp3",
  "musictoda/audio12.mp3",
  "musictoda/audio13.mp3",
  "musictoda/audio14.mp3",
  "musictoda/audio15.mp3",
  "musictoda/audio16.mp3",
  "musictoda/audio17.mp3",
  "musictoda/audio18.mp3",
  "musictoda/audio19.mp3",
  "musictoda/audio20.mp3",
  "musictoda/audio21.mp3",
  "musictoda/audio22.mp3",
  "musictoda/audio23.mp3",
  "musictoda/audio24.mp3",
  "musictoda/audio25.mp3",
  "musictoda/audio26.mp3",
  "musictoda/audio27.mp3",
  "musictoda/audio28.mp3",
  "musictoda/audio29.mp3",
  "musictoda/audio30.mp3",
  "musictoda/audio31.mp3",
  "musictoda/audio32.mp3",
  "musictoda/audio33.mp3",
  "musictoda/audio34.mp3",
  "musictoda/audio35.mp3",
  "musictoda/audio36.mp3",
  "musictoda/audio37.mp3",
  "musictoda/audio38.mp3",
  "musictoda/audio39.mp3",
  "musictoda/audio40.mp3",
  "musictoda/audio41.mp3",
  "musictoda/audio42.mp3",
  "musictoda/audio43.mp3",
  "musictoda/audio44.mp3",
  "musictoda/audio45.mp3",
  "musictoda/audio46.mp3",
  "musictoda/audio47.mp3",
  "musictoda/audio48.mp3",
  "musictoda/audio49.mp3",
  "musictoda/audio50.mp3",
  "musictoda/audio51.mp3",
  "musictoda/audio52.mp3",
  "musictoda/audio53.mp3",
  "musictoda/audio54.mp3",
  "musictoda/audio55.mp3",
  "musictoda/audio56.mp3",
  "musictoda/audio57.mp3",
  "musictoda/audio58.mp3",
  "musictoda/audio59.mp3",
  "musictoda/audio60.mp3",
  "musictoda/audio61.mp3",
  "musictoda/audio62.mp3",
  "musictoda/audio63.mp3",
  "musictoda/audio64.mp3",
  "musictoda/audio65.mp3",
  "musictoda/audio66.mp3",
  "musictoda/audio67.mp3",
  "musictoda/audio68.mp3",
  "musictoda/audio69.mp3",
  "musictoda/audio70.mp3",
  "musictoda/audio71.mp3",
  "musictoda/audio72.mp3",
  "musictoda/audio73.mp3",
  "musictoda/audio74.mp3",
  "musictoda/audio75.mp3",
  "musictoda/audio76.mp3",
  "musictoda/audio77.mp3",
  "musictoda/audio78.mp3",
  "musictoda/audio79.mp3",
  "musictoda/audio80.mp3",
  "musictoda/audio81.mp3",
  "musictoda/audio82.mp3",
  "musictoda/audio83.mp3",
  "musictoda/audio84.mp3",
  "musictoda/audio85.mp3",
  "musictoda/audio86.mp3",
  "musictoda/audio87.mp3",
  "musictoda/audio88.mp3",
  "musictoda/audio89.mp3",
  "musictoda/audio90.mp3",
  "musictoda/audio91.mp3",
  "musictoda/audio92.mp3",
  "musictoda/audio93.mp3",
  "musictoda/audio94.mp3",
  "musictoda/audio95.mp3",
  "musictoda/audio96.mp3",
  "musictoda/audio97.mp3",
  "musictoda/audio98.mp3",
  "musictoda/audio99.mp3",
  "musictoda/audio100.mp3",
  "musictoda/audio101.mp3",
  "musictoda/audio102.mp3",
  "musictoda/audio103.mp3",
  "musictoda/audio104.mp3",
  "musictoda/audio105.mp3",
  "musictoda/audio106.mp3",
  "musictoda/audio107.mp3",
  "musictoda/audio108.mp3",
  "musictoda/audio109.mp3",
  "musictoda/audio110.mp3",
  "musictoda/audio111.mp3",
  "musictoda/audio112.mp3",
  "musictoda/audio113.mp3",
  "musictoda/audio114.mp3",
  "musictoda/audio115.mp3",
  "musictoda/audio116.mp3",
  "musictoda/audio117.mp3",
  "musictoda/audio118.mp3",
  "musictoda/audio119.mp3",
  "musictoda/audio120.mp3",
  "musictoda/audio121.mp3",
  "musictoda/audio122.mp3",
  "musictoda/audio123.mp3",
  "musictoda/audio124.mp3",
  "musictoda/audio125.mp3",
  "musictoda/audio126.mp3",
  "musictoda/audio127.mp3"
];

  // Agrega más audios aquí siguiendo el mismo format
let currentIndex = 0;
const audioPlayer = document.getElementById("audio-player");
const playQueueButton = document.getElementById("play-queue");
const audioList = document.getElementById("audio-list");
const nowPlaying = document.getElementById("now-playing");

// Mostrar nombres de los audios en pantalla
audioFiles.forEach((file, index) => {
  const li = document.createElement("li");
  li.textContent = `Audio ${index + 1}: ${file.split("/").pop()}`;
  audioList.appendChild(li);
});

// Reproducir el siguiente audio
function playNext() {
  if (currentIndex < audioFiles.length) {
    const currentFile = audioFiles[currentIndex];
    audioPlayer.src = currentFile;
    audioPlayer.play();
    nowPlaying.textContent = `🎶 Reproduciendo: ${currentFile.split("/").pop()}`;
    currentIndex++;
  } else {
    nowPlaying.textContent = "✅ Fin de la lista";
    currentIndex = 0;
    audioPlayer.onended = null;
  }
}

// Activar reproducción en cola
playQueueButton.addEventListener("click", () => {
  currentIndex = 0;
  playNext();
  audioPlayer.onended = playNext;
});
