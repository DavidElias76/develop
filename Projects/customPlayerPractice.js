
// understood the concept the scrub function not working properly

// get the elements
const video = document.querySelector('.viewer');
const progress= document.querySelector('.progress');
const progressBar = document.querySelector('.progress__filled');
const toggleButton = document.querySelector('.toggle');
const ranges = document.querySelectorAll('input[type = "range"]');
const skipButtons = document.querySelectorAll('[data-skip]');

console.log(skipButtons)
console.log(ranges)

function playVideo(){

    if(video.paused) {
        video.play();
    }else{
        video.pause();
    }
}

function updateButton(){
    const icon =  video.paused ? '►' : '❚ ❚'
    toggleButton.textContent = icon;
    console.log(icon);
}

skipButtons.forEach(button => button.addEventListener("click", () => {
    console.log(button.dataset.skip)
    video.currentTime += parseInt(button.dataset.skip);
}))

ranges.forEach(range => range.addEventListener("change", () => {
    console.log(range.name);
    video[range.name] = range.value;
    console.log(range.value);
}))

function handleProgress(){
    const percent = (video.currentTime  / video.duration) * 1000;
    progressBar.style.flexBasis = `${percent}%`; // updating the flex basis value
}

// function scrub
function scrub(e){
    const scrubTime = (e.offsetX / progress.offsetWidth) * video.duration;
    video.currentTime = scrubTime;
 
}
video.addEventListener('click', playVideo);
video.addEventListener('play', updateButton);
video.addEventListener('pause', updateButton);
video.addEventListener('timeupdate', handleProgress);
toggleButton.addEventListener('click', playVideo);
ranges.forEach(range => range.addEventListener('click',  handleProgress));
ranges.forEach(range => range.addEventListener('mouseover',  handleProgress));

let mousedown = false;
progress.addEventListener('click', scrub);
progress.addEventListener('mousemove', (e) => mousedown && scrub(e));
progress.addEventListener('mousedown', () => mousedown = true);
progress.addEventListener('mouseup', () => mousedown = false);