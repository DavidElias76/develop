
// using the reduce method to calculate the time 

// OPTION 1 ;

const timeNodes = Array.from(document.querySelectorAll('[data-time]'));

const newSeconds = timeNodes
                .map(node => node.dataset.time)
                .map(timeNode => {
                const [mins, secs] =  timeNode.split(':').map(parseFloat)
                return (mins  * 60) + secs;
            }).reduce((total, videSeconds) => total + videSeconds)
                
let newSecondsLeft = newSeconds;

const newHours = Math.floor(newSecondsLeft / 3600);
newSecondsLeft = newSecondsLeft % 3600;

const newMinutes = Math.floor(newSecondsLeft / 60);
newSecondsLeft = newSecondsLeft % 60;

console.log(`There are: ${newHours}hours, ${newMinutes}minutes`);
// console.log(seconds);

// OPTION 2: simpler method

const seconds = timeNodes.map(node => node.dataset.time); // returns an array

const nodesSeconds = seconds.map(timecode => {

    const [mins, secs] = timecode.split(':').map(parseFloat); // destucture the array

    return (mins * 60) + secs; // convert all the values into seconds
})

const totalSeconds = nodesSeconds.reduce((total, vidSeconds) => total + vidSeconds)

let secondsLeft = totalSeconds;

const hours = Math.floor(secondsLeft / 3600);
secondsLeft = secondsLeft % 3600;

const minutes = Math.floor(secondsLeft / 60);
secondsLeft = secondsLeft % 60;

console.log(`There are: ${hours}hours, ${minutes}minutes`);