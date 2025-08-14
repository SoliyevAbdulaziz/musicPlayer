const audio = document.querySelector(".audio")
const musicImg = document.querySelector(".musicImg")
const nextBtn = document.querySelector(".nextBtn")
const prevBtn = document.querySelector("#prevBtn")
const musicplay = document.querySelector("#musicIcon")
const timeMusic = document.querySelector(".timeMusic")
const startTime = document.querySelector(".startTime")
const line = document.querySelector(".line")
const musicLine = document.querySelector(".musicLine")
const modal = document.querySelector(".modal")
const dote = document.querySelector("#dote")
const body= document.querySelector("body")

const musicData = [
    "HabibiyaNurilaye",
    "Ibarhim_Tatlsas-leylimley",
    "Isyankar",
    "Kurtlar_Vadisi-Halilİbrahim",
    "Modern_Talking_You're_My_Heart",
    "ШералиЖураев-бандаман",
];

let musicIndex = 3;

const playMusic = () => {
    musicImg.setAttribute("src", `./imgs/${musicData[musicIndex]}.jpg`)
    audio.setAttribute("src", `./music/${musicData[musicIndex]}.mp3`)
};

playMusic();

const nextMusic = () => {
    if (musicIndex < musicData.length - 1) {
        musicIndex = musicIndex + 1
    } else {
        musicIndex = 0;
    }
    playMusic();
    if (musicplay.classList.contains("fa-circle-play")) {
        audio.pause()
        body.classList.remove("active")
    } else {
        audio.play()
        body.classList.add("active")
    }
}

nextBtn.addEventListener("click", () => {
    nextMusic()
});

prevBtn.addEventListener("click", () => {
    if (musicIndex == 0) {
        musicIndex = musicData.length - 1
    } else {
        musicIndex = musicIndex - 1;
    }
    playMusic();
    if (musicplay.classList.contains("fa-circle-play")) {
        audio.pause()
        body.classList.remove("active")
    } else {
        audio.play()
        body.classList.add("active")
    }
});

musicplay.addEventListener("click", () => {
    if (musicplay.classList.contains("fa-circle-play")) {
        musicplay.classList.remove("fa-circle-play");
        musicplay.classList.add("fa-circle-pause");
        audio.play()
        body.classList.add("active")
    } else {
        musicplay.classList.remove("fa-circle-pause");
        musicplay.classList.add("fa-circle-play");
        audio.pause()
        body.classList.remove("active")
    }
})

audio.addEventListener("timeupdate", (e) => {
    let duration = e.target.duration;
    let currentTime = e.target.currentTime;

    let durationMin = Math.floor(duration / 60);
    let durationSec = Math.floor(duration % 60);
    let currentMin = Math.floor(currentTime / 60);
    let currentSec = Math.floor(currentTime % 60);


    if (isNaN(durationMin) && isNaN(durationSec)) {
        timeMusic.textContent = `00:00`;
    } else {
        timeMusic.textContent = `${durationMin >= 10 ? durationMin : "0" + durationMin
            }:${durationSec >= 10 ? durationSec : "0" + durationSec}`;
    }

    if (isNaN(currentMin) && isNaN(currentSec)) {
        startTime.textContent = `00:00`;
    } else {
        startTime.textContent = `${currentMin >= 10 ? currentMin : "0" + currentMin
            }:${currentSec >= 10 ? currentSec : "0" + currentSec
            }`;
    }
    //    --------------------------------------------------
    musicLine.style = `width: ${(currentTime * 100) / duration}%`;

});

line.addEventListener("click", (e) => {
    let bosgannuqtam = e.offsetX;
    let umumiywidth = e.currentTarget.clientWidth;
    let duration = audio.duration
    let natija = (bosgannuqtam * duration) / umumiywidth;
    audio.currentTime = natija;
});

audio.addEventListener("ended", () => {
    nextMusic();

});
dote.addEventListener("click", () => {
    modal.classList.toggle("active")
});

musicData.forEach((item) => {
    modal.innerHTML += `
     <h3>${item}</h3>
    `
})




