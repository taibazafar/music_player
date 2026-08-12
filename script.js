const audio = document.getElementById("audio");

const playButton = document.getElementById("play-button");

const progress = document.getElementById("progress");

const volume = document.getElementById("volume");

const currentTime = document.getElementById("current-time");

const duration = document.getElementById("duration");


function togglePlay() {

    if (audio.paused) {

        audio.play();

        playButton.textContent = "⏸";

    } else {

        audio.pause();

        playButton.textContent = "▶";

    }

}


// Update progress

audio.addEventListener("timeupdate", function () {

    if (audio.duration) {

        progress.value =
            (audio.currentTime / audio.duration) * 100;

    }

    currentTime.textContent =
        formatTime(audio.currentTime);

});


audio.addEventListener("loadedmetadata", function () {

    duration.textContent =
        formatTime(audio.duration);

});


progress.addEventListener("input", function () {

    audio.currentTime =
        (progress.value / 100) * audio.duration;

});


volume.addEventListener("input", function () {

    audio.volume = volume.value;

});


function formatTime(seconds) {

    if (isNaN(seconds)) {
        return "0:00";
    }

    let minutes = Math.floor(seconds / 60);

    let remainingSeconds =
        Math.floor(seconds % 60);

    if (remainingSeconds < 10) {

        remainingSeconds =
            "0" + remainingSeconds;

    }

    return minutes + ":" + remainingSeconds;

}


function previousSong() {

    audio.currentTime = 0;

}


function nextSong() {

    audio.currentTime = 0;

    audio.play();

    playButton.textContent = "⏸";

}