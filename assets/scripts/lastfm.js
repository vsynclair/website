const USERNAME = "soulacid";
const BASE_URL = `https://lastfm-last-played.biancarosa.com.br/${USERNAME}/latest-song`;

const getTrack = async () => {
    const request = await fetch(BASE_URL);
    const json = await request.json();

    // true only while a song is actually playing
    const isPlaying = json.track['@attr']?.nowplaying === "true";

    // same markup either way, only the label changes
    document.getElementById("listening").innerHTML = `
    <img src="${json.track.image[3]['#text']}">
    <div id="trackInfo">
    <h3 id="trackName">${json.track.name}</h3>
    <p id="artistName">${json.track.artist['#text']}</p>
    </div>
    `
};

getTrack();
setInterval(() => { getTrack(); }, 10000);

// turn the mouse wheel into sideways scrolling on desktop only
const sections = document.getElementById('sections');
sections.addEventListener('wheel', (e) => {
  if (window.matchMedia('(max-width: 600px)').matches) return;
  e.preventDefault();
  sections.scrollLeft += e.deltaY;
}, { passive: false });