
const video = document.querySelector('.player'); // video element
const canvas = document.querySelector('.photo'); // canvas element
const ctx = canvas.getContext('2d'); // write in  2d format
const strip = document.querySelector('.strip'); // div element  
const snap = document.querySelector('.snap'); // audio element

// 
function getVideo(){

    navigator.mediaDevices.getUserMedia({video: true, audio:  false})
        .then(localMediaStream => {
            video.srcObject = localMediaStream
            console.log(localMediaStream);
            video.play();
        })
        .catch(err => {
            console.error("No video found",  err);
        })
}

function toCanvas(){

    const width = video.videoWidth
    const height = video.videoHeight;

    canvas.width = width
    canvas.height = height

    return setTimeout(() => {
        ctx.drawImage(video, 0, 0, width, height);
    }, 16)
}

function takePhoto(){

    snap.currentTime = 0;
    snap.play();

    const data = canvas.toDataULRL('image/jpeg');
    const link = document.createElement('a');
    link.href = data;
    link.setAttribute('download', 'handsome')
    link.innerHTML = `<img src = "${data}" alt = "handsome photo">`
    strip.insertBefore(link, strip.firstChild)
}

getVideo();
video.addEventListener('canplay', paintToCanvas)