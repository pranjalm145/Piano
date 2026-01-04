const white = document.querySelectorAll('.white');
const black = document.querySelectorAll('.black');
const vol = document.querySelector('#volume')
white.forEach(key => {
    const text = key.children[0].textContent;
    key.addEventListener('click', function () {
        let audio;
        if (text === 'A') {
            audio = new Audio('music/28.mp3');
            // audio.play();
        }
        if (text === 'B') {
            audio = new Audio('music/29.mp3');
            // audio.play();
        }
        if (text === 'C') {
            audio = new Audio('music/30.mp3');
            // audio.play();
        }
        if (text === 'D') {
            audio = new Audio('music/31.mp3');
            // audio.play();
        }
        if (text === 'E') {
            audio = new Audio('music/32.mp3');
            // audio.play();
        }
        if (text === 'F') {
            audio = new Audio('music/33.mp3');
            // audio.play();
        }
        if (text === 'G') {
            audio = new Audio('music/34.mp3');
            // audio.play();
        }
        if (text === 'H') {
            audio = new Audio('music/35.mp3');
            // audio.play();
        }
        if (text === 'I') {
            audio = new Audio('music/36.mp3');
            // audio.play();
        }
        if (text === 'J') {
            audio = new Audio('music/37.mp3');
            // audio.play();
        }
        if (text === 'K') {
            audio = new Audio('music/38.mp3');
            // audio.play();
        }
        if (text === 'L') {
            audio = new Audio('music/39.mp3');
            // audio.play();
        }
        if (text === 'M') {
            audio = new Audio('music/40.mp3');
            // audio.play();
        }
        if (text === 'N') {
            audio = new Audio('music/41.mp3');
            // audio.play();
        }
        if(audio){
            audio.volume = vol.value;
            audio.play();
        }
    })
})

black.forEach(key =>{
    const text = key.children[0].textContent;
    key.addEventListener('click',function(){
        let audio;
        if (text === 'O') {
            audio = new Audio('music/42.mp3');
            // audio.play();
        }
        if (text === 'P') {
            audio = new Audio('music/43.mp3');
            // audio.play();
        }
        if (text === 'Q') {
            audio = new Audio('music/44.mp3');
            // audio.play();
        }
        if (text === 'R') {
            audio = new Audio('music/45.mp3');
            // audio.play();
        }
        if (text === 'S') {
            audio = new Audio('music/46.mp3');
            // audio.play();
        }
        if (text === 'T') {
            audio = new Audio('music/47.mp3');
            // audio.play();
        }
        if (text === 'U') {
            audio = new Audio('music/48.mp3');
            // audio.play();
        }
        if (text === 'V') {
            audio = new Audio('music/49.mp3');
            // audio.play();
        }
        if (text === 'W') {
            audio = new Audio('music/50.mp3');
            // audio.play();
        }
        if (text === 'X') {
            audio = new Audio('music/51.mp3');
            // audio.play();
        }
        if(audio){
            audio.volume = vol.value;
            audio.play();
        }
    })
})