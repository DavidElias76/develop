
const canvas = document.querySelector('#draw');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.width = window.innerHeight;
ctx.strokeStyle = '#BADA55';
ctx.lineJoin = 'round';
ctx.lineCap = 'round';
ctx.lineWidth = 100;
ctx.globalCompositeOperation = 'multiply'; //photo effect

let isDrawing = false;
let lastX = 0;// start line position x
let lastY = 0 // end line postion y
let hue = 0;
let direction = true;

function draw(e){
    if(!isDrawing) return; // stop the function from running when not moused down
    console.log(e);

    ctx.strokeStyle = `hsl(${hue}, 100%, 50%)`; // change color based on hue
    ctx.lineWidth = hue; // change line width based on hue

    ctx.beginPath();
    // start from
    ctx.moveTo(lastX, lastY);
    // go to
    ctx.lineTo(e.offsetX, e.offsetY); // go to
    // draw the line
    ctx.stroke();

    // update lastX, lastY to the current position
    [lastX, lastY] = [e.offsetX, e.offsetY]; // destructuring assignment same as below

    // lastX = e.offsetX; // update lastX to the current position
    // lastY = e.offsetY; // update lastY to the current position

    hue++; // increment hue to change color

    // reset the hue color
    if(hue >= 360){
        hue = 0;
    }

    // ctx.lineWidth++; // increment line width

    if(ctx.lineWidth >= 100 || ctx.lineWidth <= 1){
        direction = !direction; // reverse the direction
    }

    if(direction){
        ctx.lineWidth++;
    }else{
        ctx.lineWidth--;
    }
}

canvas.addEventListener('mouseover', draw);
canvas.addEventListener('maousedown', () =>{
    isDrawing = true;
    [lastX, lastY] = [e.offsetX, e.offsetY]; // destructuring assignment

});

canvas.addEventListener('mouseup', () => isDrawing = false);
canvas.addEventListener('mouseout', () => isDrawing = false);
