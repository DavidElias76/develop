const questions = [
  {
    category: "Geography",
    question: "What is the capital of France?",
    choices: ["Lyon","Paris", "Marseille"],
    answer: "Paris"
  },
  {
    category: "Science",
    question: "What planet is known as the Red Planet?",
    choices: ["Mars", "Jupiter", "Saturn"],
    answer: "Mars"
  },
  {
    category: "History",
    question: "Who was the first president of the United States?",
    choices: ["Thomas Jefferson", "Abraham Lincoln", "George Washington",],
    answer: "George Washington"
  },
  {
    category: "Literature",
    question: "Who wrote 'Romeo and Juliet'?",
    choices: ["Charles Dickens","William Shakespeare", "Mark Twain"],
    answer: "William Shakespeare"
  },
  {
    category: "Math",
    question: "What is the value of π (pi) approximately?",
    choices: ["2.72", "1.62", "3.14",],
    answer: "3.14"
  }
];

const mainContainer = document.querySelector('.container')
const startScreen = document.getElementById('startScreen')
const quizScreen= document.getElementById('quizScreen')
const resultsScreen = document.getElementById('resultsScreen')
const startBtn = document.getElementById('startBtn')
const cardContainer = document.querySelector('.card')
// 
let currentQuestion = document.getElementById('currentQuestion'); // get the span element
let currentQuestionIndex = 0; // current question index 

let totalQuestionsDisplay = document.getElementById('totalQuestionsDisplay'); // total question to be displayed
totalQuestionsDisplay.textContent = questions.length // show the length of the question

let askedQuestions = []; // To store questions that have been asked

let score = document.getElementById('score') // get the score span element
let scoreValue = 0

// const resultsScreen = document.getElementById('resultsScreen')

const restartBtn = document.getElementById('restartBtn')

// add dom loaded event 
document.addEventListener('DOMContentLoaded', (e) => {
    e.preventDefault()
    
    // hide theh quiz screen 
    quizScreen.classList.remove('show')
    quizScreen.classList.add('hide')
    
    // hide the result screen
    resultsScreen.classList.remove('show')
    resultsScreen.classList.add('hide')
    
})

// add an event listerner to te start btn
startBtn.addEventListener('click', (e) => {
    e.preventDefault()

    // hide the start screen 
    startScreen.classList.remove('show')
    startScreen.classList.add('hide')
    
    // show the quiz screen
    quizScreen.classList.remove('hide')
    quizScreen.classList.add('show')

    displayQuestions(questions)

    startTimeCountDown() // start the countdown of 30 seconds going downwards
    
})

// the getrandomequestion return an object selected at random
// this function has infinite loop and needs to be fixed
function getRandomQuestion(questionArray){

   // Check if all questions have been asked
    if (askedQuestions.length >= questionArray.length) {
        askedQuestions = []; // Reset to start over
        showResults() // show the results
        console.log("All questions asked! Resetting...");
    }

    const randomQuestion = Math.floor(Math.random() * questionArray.length)
    const seleectedOption = questionArray[randomQuestion]
    
   //Check if the selected option is already in the asked questions array
    const alreadyAsked = askedQuestions.some(obj => obj.question === seleectedOption.question);

    // If NOT already asked, use it
    if (!alreadyAsked) {
        askedQuestions.push(seleectedOption);
        return seleectedOption;
    } else {
        // Question already asked, try again
        return getRandomQuestion(questionArray);
    }

}

// function to display questions 
function displayQuestions(questionArray){
    
    const randomQuestionObj = getRandomQuestion(questionArray)
    console.log(randomQuestionObj)

    currentQuestion.textContent = currentQuestionIndex += 1 ; // increment the value by 1 when the displayquestion function is called
    
    // display the buttons
    let choicesHTML = '';
    randomQuestionObj.choices.map(choice => {
        choicesHTML += `<button class="answer-btn">${choice}</button>`
    }).join('')
    
    const {category, question} = randomQuestionObj; // destructure the object to get the category and the question
    
    cardContainer.innerHTML = `
        <div class="category-badge">${category}</div>
        <h2 id="questionText" class="question-text">${question}</h2>
        <div id="answersContainer" class="answers-container">${choicesHTML}</div>
        <div id="feedbackContainer" class="feedback-container">
            <p id="feedbackText" class="feedback-text"></p>
            <button id="nextBtn" class="btn btn-secondary">Next Question</button>
        </div>
    `;
    
    // Select all the answer buttons that were just created
    const answerButtons = cardContainer.querySelectorAll('.answer-btn'); // get the buttons and loop through each button
    const feedbackText = document.getElementById('feedbackText')
    const nextBtn = document.getElementById('nextBtn')
    console.log(answerButtons)


    // add event listener to each button
    
    answerButtons.forEach(btn => btn.addEventListener('click', () => {

        if(btn.textContent === randomQuestionObj.answer){
            btn.style.backgroundColor = 'green';
            feedbackText.textContent = `That is the correct answer ${randomQuestionObj.answer}.`
            score.textContent = scoreValue += 1; // increment the value of score is the correct answer is selected
        }else{
            btn.style.backgroundColor = 'red'
            feedbackText.textContent = `You have selected ${btn.textContent}. The correct answer is ${randomQuestionObj.answer}`
        }
    }))
    
    // callback the diplay questions and get the next questions from the question array
    nextBtn.addEventListener('click', () => {
      displayQuestions(questionArray)
    })
    
}

// function to display the time running

let startTime = null; // start at 30 seconds
let timer = null; // store the setInterval id
let isRunning = false; // tracks if timer is running

function startTimeCountDown(){
  
  if(isRunning) return; // prevent multiple timers
  
  let timeLeft = document.getElementById('timeLeft');
  timeLeft.textContent = ''; // reset the timeleft value
  
  startTime = 40; // reset the timer
  isRunning = true; // change the isRunning timer to true
  
  // update the display immediately
  updateTimeDisplay();
  
  // Update every second (1000ms)
  timer = setInterval(() => {
    startTime--; // decrease time by 1 second
    updateTimeDisplay(); // call the function every 1 second

    if(startTime <= 0){ // Check startTime, not timeLeft
      stopTimer(); // stop the timer
      handleTimeUp(); // Do something when time runs out
    }

  }, 1000);

}

// function to stop the timer when the startTime reaches 30
function stopTimer(){
  clearInterval(timer);
  isRunning = false;
  timer = null;
}

function updateTimeDisplay(){
    let timeLeft = document.getElementById('timeLeft'); // display the seconds counting
    timeLeft.textContent = String(startTime).padStart(2, "0");

    const timerBar = document.getElementById('timerBar')
    const percentage = (startTime / 40) * 100; // Calculate percentage remaining
    timerBar.style.width = percentage + '%'; // style the width to reduct the width by percentage

    // change the color of the timebar
    timerBar.classList.remove('warning', 'danger');
    if (startTime <= 5) {
        timerBar.classList.add('danger');
    } else if (startTime <= 10) {
        timerBar.classList.add('warning');
    }
}

function handleTimeUp() {
    let score = document.getElementById('score'); // You'll need to get this element
    score.textContent = scoreValue -= 1; // remove the score by 1 when time ended

    const feedbackText = document.getElementById('feedbackText')
    feedbackText.textContent = `Your time is up!`;
    feedbackText.style.background = 'red' // add a color to the text

    // You could automatically go to next question or show results and reset the array to start looping again
    askedQuestions = [] // reset the array of ased question to start again

    // hide the quiz section and show the startscreen sections

    // hide the quiz screen
    quizScreen.classList.remove('show')
    quizScreen.classList.add('hide')

    // hide the result screen
    resultsScreen.classList.remove('show')
    resultsScreen.classList.add('hide')

    // show the start screen 
    startScreen.classList.remove('hide')
    startScreen.classList.add('show')
    
    displayQuestions(questions); // Move to next question

}

// function to display the results
function showResults(){
  
  // remove the quiz screen 
    quizScreen.classList.remove('show')
    quizScreen.classList.add('hide')

    resultsScreen.classList.remove('hide')
    resultsScreen.classList.add('show')

    // get the final score
    const finalScore = document.getElementById('finalScore')
    finalScore.textContent = scoreValue;

    // const maxScore = document.getElementById('maxScore')

    const scorePercentage = document.getElementById('scorePercentage')
    scorePercentage.textContent = '' // reset it 

    // calculate the score

    const percentage = (Number(scoreValue) / Number(questions.length)) * 100;
    scorePercentage.textContent = percentage.toFixed(1) + "%";

    const resultsList = document.getElementById('resultsList')

    // check the score value
    switch (scoreValue) { 
      case 1:
        resultsList.textContent = `Failed, Try again`
        resultsList.style.color = 'red'
        break;
      case 2:
        resultsList.textContent = `Poor Score`
        resultsList.style.color = 'red'
        break;

      case 3:
        resultsList.textContent = `Good Score`
        resultsList.style.color = 'yellow'
      break;

      case 4:
        resultsList.textContent = `Perfect Score`
        resultsList.style.color = 'green'
        break;

      case 5:
        resultsList.textContent = `Excellent Score`
        resultsList.style.color = 'green'
        break;

      default:
        resultsList.textContent = `Cannot get the score`
        break;
    }
}

restartBtn.addEventListener('click', (e) => {
  e.preventDefault()

  resultsScreen.classList.remove('show')
  resultsScreen.classList.add('hide')

  // hide the start screen 
  startScreen.classList.remove('hide')
  startScreen.classList.add('show')

  scoreValue = 0; // reset the score value to 0
  askedQuestions = []; // reset the array of questions
  const score = document.getElementById('score');
  score.textContent = scoreValue;

})