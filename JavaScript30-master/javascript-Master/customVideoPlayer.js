
// building a custom video pleyer controls

// get our elements
const player = document.querySelector('.player');
const video = player.querySelector('.viewer');
const progress = document.querySelector('.progress')
const progresBar = document.querySelector('.progress__filled');
const toggle = document.querySelector('.toggle');
const skipButtons= document.querySelectorAll('[data-skip]'); // get the elements with the attribute
const ranges = document.querySelectorAll('.player__slider');
console.log(ranges)
// build our functions

// play or pause the button
function togglePlay(){
    // const method = video.paused ? 'play' : 'pause';
    // video[method]();
// to play and pause the video
    if(video.paused){
        video.play();
    }else{
        video.pause();
    }
}
// update the icon button
function updateButton(){

    const icon = video.paused ? '►' : '❚ ❚'; 
    toggle.textContent = icon
    console.log(icon);

    console.log('update the button');
}

// function to skip the video
skipButtons.forEach(button => button.addEventListener('click', () => {
    console.log(button.dataset.skip); // print out the value of the data attribute which is 25 
    video.currentTime += parseFloat(button.dataset.skip); // convert the value into an interger
}))

// range input
ranges.forEach(range => range.addEventListener('change', () => {
    console.log(range.value);
    video[range.name] = range.value;
    console.log(range.name);

}))

// function to handle progress
// updating te flex-basis value in the css
function handleProgress(){
    const percent = (video.currentTime / video.duration) * 1000;
    progressBar.style.flexBasis = `${percent}%`;
}

// function to scrub the video
progress.addEventListener('click', () => {
    console.log(e);
    const scrubTime =  (e.offset / progresBar.offsetWidth) *  video.duration;
    video.currentTime = scrubTime;
    
});

// ranges.forEach(range => range.addEventListener('mousemove', () => {
//     console.log(range.value);
// }))

// hook up event listeners
video.addEventListener('click', togglePlay); //  when you click the video it will call back the function 
video.addEventListener('play', updateButton);
video.addEventListener('pause', updateButton);
video.addEventListener('timeupdate', handleProgress);
toggle.addEventListener('click', togglePlay); // the button
ranges.forEach(range => range.addEventListener('click',  handleProgress));
ranges.forEach(range => range.addEventListener('mouseover',  handleProgress));

let mouseDown = false;
progress.addEventListener('mousemove',  (e) => {
    if(mouseDown){
        scrubTime(e);
    }
});
progress.addEventListener('mousedown', () => mouseDown = true);
progress.addEventListener('mouseup', () => mouseDown = false);

    // function skip(){
    //     console.log(button.dataset.skip); // print out the value of the data attribute which is 25 
    // }