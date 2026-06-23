// ======================
// Songs
// ======================

const songs = [

{
title:"Song One",
artist:"Artist One",
src:"/Users/krishnakumar/Downloads/Jain – Makeba - Makeba (1).mp3",
cover:"maak.jpeg"
},

{
title:"Song Two",
artist:"Artist Two",
src:"/Users/krishnakumar/Downloads/Jain – Makeba - Makeba (1).mp3",
cover:"maak.jpeg"
},

{
title:"Song Three",
artist:"Artist Three",
src:"/Users/krishnakumar/Downloads/Jain – Makeba - Makeba (1).mp3",
cover:"maak.jpeg"
},
];

// ======================
// Elements
// ======================

const audio=document.getElementById("audio");

const title=document.getElementById("title");

const artist=document.getElementById("artist");

const cover=document.getElementById("cover");

const play=document.getElementById("play");

const prev=document.getElementById("prev");

const next=document.getElementById("next");

const shuffle=document.getElementById("shuffle");

const repeat=document.getElementById("repeat");

const progress=document.getElementById("progress");

const progressContainer=document.querySelector(".progress-container");

const current=document.getElementById("current");

const duration=document.getElementById("duration");

const volume=document.getElementById("volume");

const playlist=document.querySelectorAll("#playlist li");

// ======================
// Variables
// ======================

let songIndex=0;

let playing=false;

let repeatMode=false;

// ======================
// Load Song
// ======================

function loadSong(index){

title.innerHTML=songs[index].title;

artist.innerHTML=songs[index].artist;

cover.src=songs[index].cover;

audio.src=songs[index].src;

document.getElementById("download").href=songs[index].src;

playlist.forEach(item=>item.classList.remove("active"));

playlist[index].classList.add("active");

}

loadSong(songIndex);

// ======================
// Play
// ======================

function playSong(){

audio.play();

playing=true;

play.innerHTML='<i class="fas fa-pause"></i>';

}

// ======================
// Pause
// ======================

function pauseSong(){

audio.pause();

playing=false;

play.innerHTML='<i class="fas fa-play"></i>';

}

// ======================
// Play Button
// ======================

play.onclick=()=>{

playing?pauseSong():playSong();

};

// ======================
// Next
// ======================

function nextSong(){

songIndex++;

if(songIndex>=songs.length){

songIndex=0;

}

loadSong(songIndex);

playSong();

}

next.onclick=nextSong;

// ======================
// Previous
// ======================

function prevSong(){

songIndex--;

if(songIndex<0){

songIndex=songs.length-1;

}

loadSong(songIndex);

playSong();

}

prev.onclick=prevSong;

// ======================
// Playlist Click
// ======================

playlist.forEach((item,index)=>{

item.onclick=()=>{

songIndex=index;

loadSong(songIndex);

playSong();

};

});
// ======================
// Progress Bar
// ======================

audio.addEventListener("timeupdate", updateProgress);

function updateProgress(e){

const {duration,currentTime}=e.srcElement;

const percent=(currentTime/duration)*100;

progress.style.width=percent+"%";

current.innerHTML=formatTime(currentTime);

if(duration){

document.getElementById("duration").innerHTML=formatTime(duration);

}

}

// ======================
// Format Time
// ======================

function formatTime(time){

const min=Math.floor(time/60);

const sec=Math.floor(time%60);

return min+":"+(sec<10?"0"+sec:sec);

}

// ======================
// Seek Song
// ======================

progressContainer.addEventListener("click",setProgress);

function setProgress(e){

const width=this.clientWidth;

const clickX=e.offsetX;

const duration=audio.duration;

audio.currentTime=(clickX/width)*duration;

}

// ======================
// Volume
// ======================

volume.addEventListener("input",()=>{

audio.volume=volume.value;

});

// ======================
// Song End
// ======================

audio.addEventListener("ended",()=>{

if(repeatMode){

audio.currentTime=0;

audio.play();

}else{

nextSong();

}

});

// ======================
// Repeat
// ======================

repeat.onclick=()=>{

repeatMode=!repeatMode;

repeat.style.color=repeatMode?"#00d4ff":"white";

};

// ======================
// Shuffle
// ======================

shuffle.onclick=()=>{

songIndex=Math.floor(Math.random()*songs.length);

loadSong(songIndex);

playSong();

};

// ======================
// Keyboard Shortcuts
// ======================

document.addEventListener("keydown",(e)=>{

if(e.code==="Space"){

e.preventDefault();

playing?pauseSong():playSong();

}

if(e.code==="ArrowRight"){

nextSong();

}

if(e.code==="ArrowLeft"){

prevSong();

}

if(e.code==="ArrowUp"){

audio.volume=Math.min(audio.volume+0.1,1);

volume.value=audio.volume;

}

if(e.code==="ArrowDown"){

audio.volume=Math.max(audio.volume-0.1,0);

volume.value=audio.volume;

}

});
// ======================
// Search Songs
// ======================

const search = document.getElementById("search");

search.addEventListener("keyup", () => {

    const value = search.value.toLowerCase();

    document.querySelectorAll("#playlist li").forEach(song => {

        song.style.display = song.innerText
            .toLowerCase()
            .includes(value)
            ? "flex"
            : "none";

    });

});

// ======================
// Favorite Songs
// ======================

const favorite = document.getElementById("favorite");

favorite.onclick = () => {

    localStorage.setItem("favoriteSong", songIndex);

    showToast("❤️ Added to Favorites");

};

// Load Favorite

window.addEventListener("load", () => {

    const fav = localStorage.getItem("favoriteSong");

    if (fav !== null) {

        songIndex = Number(fav);

        loadSong(songIndex);

    }

});

// ======================
// Theme Switch
// ======================

const theme = document.getElementById("theme");

theme.onclick = () => {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {

        localStorage.setItem("theme", "light");

    } else {

        localStorage.setItem("theme", "dark");

    }

};

window.addEventListener("load", () => {

    if (localStorage.getItem("theme") === "light") {

        document.body.classList.add("light");

    }

});

// ======================
// Toast Notification
// ======================

function showToast(message) {

    const toast = document.createElement("div");

    toast.className = "toast";

    toast.innerHTML = message;

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.classList.add("show");

    }, 50);

    setTimeout(() => {

        toast.classList.remove("show");

        setTimeout(() => {

            toast.remove();

        }, 300);

    }, 2000);

}

// ======================
// Visualizer Animation
// ======================

audio.addEventListener("play", () => {

    document
        .querySelector(".visualizer")
        .classList.add("active");

});

audio.addEventListener("pause", () => {

    document
        .querySelector(".visualizer")
        .classList.remove("active");

});
// =========================
// Dynamic Playlist
// =========================

const playlistContainer = document.getElementById("playlist");

function createPlaylist() {

playlistContainer.innerHTML = "";

songs.forEach((song,index)=>{

const li=document.createElement("li");

if(index===songIndex){

li.classList.add("active");

}

li.innerHTML=`

<img src="${song.cover}">

<div>

<h4>${song.title}</h4>

<p>${song.artist}</p>

</div>

`;

li.onclick=()=>{

songIndex=index;

loadSong(songIndex);

playSong();

createPlaylist();

};

playlistContainer.appendChild(li);

});

}

createPlaylist();

// =========================
// Update Active Song
// =========================

function updatePlaylist(){

document.querySelectorAll("#playlist li")

.forEach((item,index)=>{

item.classList.toggle(

"active",

index===songIndex

);

});

}

// =========================
// Improve Load Song
// =========================

const oldLoadSong = loadSong;

loadSong = function(index){

oldLoadSong(index);

updatePlaylist();

};

// =========================
// Loading Animation
// =========================

audio.addEventListener("waiting",()=>{

showToast("Loading...");

});

// =========================
// Song Ready
// =========================

audio.addEventListener("canplay",()=>{

console.log("Song Ready");

});

// =========================
// Double Click Favorite
// =========================

cover.addEventListener("dblclick",()=>{

localStorage.setItem("favoriteSong",songIndex);

showToast("❤️ Favorite Saved");

});

// =========================
// Auto Resume
// =========================

window.addEventListener("load",()=>{

const lastSong=localStorage.getItem("lastSong");

if(lastSong){

songIndex=parseInt(lastSong);

loadSong(songIndex);

}

});

audio.addEventListener("play",()=>{

localStorage.setItem("lastSong",songIndex);

});

// =========================
// Welcome Message
// =========================

setTimeout(()=>{

showToast("🎵 Welcome to Music Player");

},800);
// Playback Speed

const speed=document.getElementById("speed");

speed.onchange=()=>{

audio.playbackRate=speed.value;

};

// Lyrics

const lyrics=[

"Sample lyrics for Song One",

"Sample lyrics for Song Two",

"Sample lyrics for Song Three"

];

function updateLyrics(){

document.getElementById("lyricsText").innerHTML=lyrics[songIndex];

}

updateLyrics();

// Update Mini Player

function updateMiniPlayer(){

miniCover.src=songs[songIndex].cover;

miniTitle.innerHTML=songs[songIndex].title;

miniArtist.innerHTML=songs[songIndex].artist;

}

const oldLoad=loadSong;

loadSong=function(index){

oldLoad(index);

updateLyrics();

updateMiniPlayer();

};
// ============================
// Sleep Timer
// ============================

let sleepTimer = null;

function startSleepTimer(minutes) {

    if (sleepTimer) clearTimeout(sleepTimer);

    sleepTimer = setTimeout(() => {

        audio.pause();
        showToast("😴 Sleep Timer Ended");

    }, minutes * 60 * 1000);

}

// Example:
// startSleepTimer(30);

// ============================
// Save Volume
// ============================

window.addEventListener("load", () => {

    const savedVolume = localStorage.getItem("volume");

    if (savedVolume !== null) {

        audio.volume = savedVolume;
        volume.value = savedVolume;

    }

});

volume.addEventListener("input", () => {

    localStorage.setItem("volume", audio.volume);

});

// ============================
// Save Playback Position
// ============================

audio.addEventListener("timeupdate", () => {

    localStorage.setItem(
        "position_" + songIndex,
        audio.currentTime
    );

});

audio.addEventListener("loadedmetadata", () => {

    let pos = localStorage.getItem(
        "position_" + songIndex
    );

    if (pos) {

        audio.currentTime = pos;

    }

});

// ============================
// Recently Played
// ============================

function saveRecentSong() {

    let recent = JSON.parse(
        localStorage.getItem("recentSongs")
    ) || [];

    recent.unshift(songIndex);

    recent = [...new Set(recent)];

    recent = recent.slice(0, 5);

    localStorage.setItem(
        "recentSongs",
        JSON.stringify(recent)
    );

}

audio.addEventListener("play", saveRecentSong);

// ============================
// Equalizer Effect
// ============================

const bars =
document.querySelectorAll(".visualizer span");

audio.addEventListener("play", () => {

    bars.forEach(bar => {

        bar.style.animationPlayState = "running";

    });

});

audio.addEventListener("pause", () => {

    bars.forEach(bar => {

        bar.style.animationPlayState = "paused";

    });

});

// ============================
// Auto Scroll Active Song
// ============================

function scrollActiveSong() {

    const active =
    document.querySelector("#playlist .active");

    if (active) {

        active.scrollIntoView({

            behavior: "smooth",
            block: "nearest"

        });

    }

}

audio.addEventListener("play", scrollActiveSong);

// ============================
// Notification
// ============================

showToast("🎵 Premium Features Enabled");
// ======================================
// Final Optimization
// ======================================

// Smooth Fade

audio.addEventListener("play",()=>{

cover.style.animationPlayState="running";

});

audio.addEventListener("pause",()=>{

cover.style.animationPlayState="paused";

});

// Auto Play Next

audio.addEventListener("ended",()=>{

if(!repeatMode){

nextSong();

}

});

// Media Session API

if("mediaSession" in navigator){

navigator.mediaSession.setActionHandler(
"previoustrack",
()=>prevSong()
);

navigator.mediaSession.setActionHandler(
"nexttrack",
()=>nextSong()
);

navigator.mediaSession.setActionHandler(
"play",
()=>playSong()
);

navigator.mediaSession.setActionHandler(
"pause",
()=>pauseSong()
);

}

// Welcome

window.onload=()=>{

showToast("🎵 Welcome!");

loadSong(songIndex);

};

// Keyboard Shortcuts

document.addEventListener("keydown",(e)=>{

switch(e.key){

case " ":

e.preventDefault();

playing?pauseSong():playSong();

break;

case "ArrowRight":

nextSong();

break;

case "ArrowLeft":

prevSong();

break;

case "m":

audio.muted=!audio.muted;

showToast(audio.muted?"🔇 Muted":"🔊 Unmuted");

break;

}

});

// Double Click Cover

cover.addEventListener("dblclick",()=>{

favorite.click();

});

// Project Loaded

console.log("Professional Music Player Loaded Successfully");