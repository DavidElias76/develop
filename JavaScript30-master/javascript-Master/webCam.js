
const video = document.querySelector('.player'); // video element
const canvas = document.querySelector('.photo'); // canvas element
const ctx = canvas.getContext('2d'); // write in  2d format
const strip = document.querySelector('.strip'); // div element  
const snap = document.querySelector('.snap'); // audio element

// feed the index.html to local server

// install npm in the folder with the index.html

// start the npm local server and take a look at the package.json

// the code takes the snapshots from the video element and adds them to the canvas element div elemnt strip that where we put all the Images

function getVideo(){

    navigator.mediaDevices.getUserMedia({video: true, audio: false}) // returns a promise
        .then(localMediaStream => {
            console.log(localMediaStream); // when loaded it will ask want to access to the camera
            video.srcObject = localMediaStream; // convert the media stream temporarily into a url
            video.play()
     })
     .catch(err => {
        console.error(`OHH NO!`, err);
     })
}

function paintToCanvas(){

    const width = video.videoWidth;// get the video width
    const height = video.videoHeight; // get the video height

    canvas.width = width;
    canvas.height = height;

    return setInterval(() => {
        ctx.drawImage(video, 0, 0, width, height); // add the video into the canvas element(taking the frame from the video element to the canvas every 16 milliseconds)

        // call the other fnction that add extra features in the video 
        let pixels =  ctx.getImageData(0, 0, width, height)
        pixels = redEffect(pixels);// not needed extra features
        pixels =  rgbSplit(pixels) //extra features
        ctx.globalAlpha = 0.1;
    }, 16)
}

function takePhoto(){
// play the sound
    snap.currentTime = 0;
    snap.play();

    // take the data out of the canvas
    const data= canvas.toDataURL('image/jpeg'); // get the url of the video
    const link = document.createElement('a'); // create an anchor element
    link.href = data; // assign the datato the href of the image
    link.setAttribute('download', 'handsome'); // set some attribute
    link.innerHTML = ` <img src = "${data}" alt = "Handsome Man"> `; // create an image element and the data as the src
    // link.textContent = 'Download Image'; // add a text to the anchor element
    strip.insertBefore(link, strip.firstChild) // insert the link element before the strip firstchild element
    console.log(data);
}
getVideo();

video.addEventListener('canplay', paintToCanvas); // listens to the video element when the video is being played and call the paintToCanvas


// extra features in the video element

function redEffect(pixels) {

    for (let i = 0; i < pixels.data.length; i+=4) {
       pixels.data[i + 1] = pixels.data[i + 0] + 100; // red
       pixels.data[i + 1] = pixels.data[i + 0] - 50; //green
       pixels.data[i + 1] = pixels.data[i + 0] * 0.5; // blue
    }

    return pixels;
}

function rgbSplit(){
    for (let i = 0; i < pixels.data.length; i+=4) {
       pixels.data[i - 150] = pixels.data[i + 0]; // red
       pixels.data[i + 100] = pixels.data[i + 0]; // green
       pixels.data[i + 550] = pixels.data[i + 0]; // blue
    }
    return pixels;
}



// there is an onclick button that takes the photo






