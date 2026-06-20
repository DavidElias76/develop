
const arrow = document.querySelector('.arrow');
const speed = document.querySelector('.speed-value');

navigator.geolocation.watchPosition(data => {

    console.log(data); // giving the geoPosition event

    speed.textContent =  data.coords.speed;

    arrow.style.transform = `rotate(${data.coords.heading})deg`;
    
}, (err => {
    console.error("turn on you locations to proceed")
}))