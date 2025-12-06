const pianoKeys = document.querySelectorAll(".piano-keys .key");

let audio = new Audio();
audio.volume = 0.3;

const playTune = (key) => {
    audio.src = `piano_audio/${key}.wav`;
    audio.play();

    const clickedKey = document.querySelector(`[data-key="${key}"]`);
    if (clickedKey) {
        clickedKey.classList.add("active");
        setTimeout(() => clickedKey.classList.remove("active"), 150);
    }
};

pianoKeys.forEach(key => {
    key.addEventListener("click", () => playTune(key.dataset.key));
});

document.addEventListener("keydown", (e) => {
    playTune(e.key.toLowerCase());
});

// VOLUME CONTROL
document.querySelector(".volume-range").addEventListener("input", (e) => {
    audio.volume = e.target.value;
});

// SHOW/HIDE KEY LABELS
document.querySelector(".keys-toggle").addEventListener("change", (e) => {
    document.querySelector(".piano-keys").classList.toggle("hide-keys");
});
 ₹