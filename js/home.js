export function init() {
  document.querySelector(".copy-button").onclick = () => {
    if(confirm("Copying email to clipboard:"))
      navigator.clipboard.writeText(document.querySelector(".email").textContent);
  }
  (async () => {
    const songs = await fetch("/data/songs.json").then(r => r.json());
    // Get a random group
    const bands = Object.keys(songs);
    const randomBand = bands[Math.floor(Math.random() * bands.length)];

    // Get a random project from that group
    const song = songs[randomBand];
    const randomSong = song[Math.floor(Math.random() * song.length)];

    const songBlock = document.querySelector("#song");
    songBlock.querySelector("#songName").textContent = randomSong.name;
    songBlock.querySelector("#songAlbum").textContent = randomSong.album;
    songBlock.querySelector("#songBand").textContent = randomBand;
    // console.log("Group:", randomBand);
    // console.log("Project:", randomSong);
  })();
}
