const holes = document.querySelectorAll('.hole');
const moles = document.querySelectorAll('.mole');
const startButton = document.querySelector('#startButton');
// TODO: Add the missing query selectors:
const score = document.querySelector('#score');
const timerDisplay = document.querySelector('#timer');


let time = 0;
let timer;
let lastHole = 0;
let points = 0;
let difficulty = "hard";

/**
 * Generates a random integer within a range.
 */
function randomInteger(min, max) {
   return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Sets the time delay given a difficulty parameter.
 */
function setDelay(difficulty) {
 if (difficulty === "easy") {
    return 1500;
  } else if (difficulty === "normal") {
    return 1000;
  } else {
    return randomInteger(600, 1200);
  }
}

/**
 * Chooses a random hole from a list of holes.
 */
function chooseHole(holes) {
  const index = randomInteger(0, holes.length - 1);
  const hole = holes[index];

  if (hole === lastHole) {
    return chooseHole(holes);
  }

  lastHole = hole;
  return hole;

}

/**
*  //   gameStopped = stopGame()
*  //   return gameStopped
*/
function gameOver() {
   if (time > 0) {
    const timeoutId = showUp();
    return timeoutId;
  } else {
    const gameStopped = stopGame();
    return gameStopped;
  }
  
}

/**
*
* Calls the showAndHide() function with a specific delay and a hole.
*/
function showUp() {
  const delay = setDelay(difficulty);
  const hole = chooseHole(holes);
  return showAndHide(hole, delay);
}

/**
*
* The purpose of this function is to show and hide the mole given
*/
function showAndHide(hole, delay){
  // TODO: call the toggleVisibility function so that it adds the 'show' class.
   toggleVisibility(hole);

  const timeoutID = setTimeout(() => {
    // TODO: call the toggleVisibility function so that it removes the 'show' class when the timer times out.
    toggleVisibility(hole);
    gameOver();
  }, delay); // TODO: change the setTimeout delay to the one provided as a parameter
  return timeoutID;
}

/**
* Adds or removes the 'show' class that is defined in styles.css to 
*/
function toggleVisibility(hole){
  // TODO: add hole.classList.toggle so that it adds or removes the 'show' class.
   hole.classList.toggle('show');
  return hole;
}

/**
*
* After the `points` variable is incremented proceed by updating the scoreboard
*/
function updateScore() {
  
  points += 1;

  // Update the scoreboard
  score.textContent = points;

  return points;
}

/**
*
* This function clears the score by setting `points = 0`. It also updates
*
*/
function clearScore() {
  points = 0;
  score.textContent = points;
  return points;
}

/**
* Updates the control board with the timer if time > 0
*/
function updateTimer() {
  if (time > 0) {
    time -= 1;

    timerDisplay.textContent = time;
  }

  return time;
}

/**
* Starts the timer using setInterval. For each 1000ms (1 second)
*/
function startTimer() {
  // TODO: Write your code here
  timer = setInterval(updateTimer, 1000);
  return timer;
}

/**
* This is the event handler that gets called when a player
*/
function whack(event) {
  // TODO: Write your code here.
 updateScore();
  return points;
}

/**
* Adds the 'click' event listeners to the moles. See the instructions
*/
function setEventListeners(){

  for (let i = 0; i < moles.length; i++) {
    moles[i].addEventListener('click', whack);
  }
  return moles;
}

/**
* This function sets the duration of the game. 
*/
function setDuration(duration) {
  time = duration;
  return time;
}

/**
*
* This function is called when the game is stopped. 
*/
function stopGame(){
  // stopAudio(song);  //optional
  clearInterval(timer);
  return "game stopped";
}

/**
* This function starts the game when the `startButton` is clicked 
*/
function startGame(){
  clearScore();
  //stopGame();   //optional
  setDuration(10);
  setEventListeners();
  startTimer();
  showUp();
  return "game started";
}

startButton.addEventListener("click", startGame);


// Please do not modify the code below.
// Used for testing purposes.
window.randomInteger = randomInteger;
window.chooseHole = chooseHole;
window.setDelay = setDelay;
window.startGame = startGame;
window.gameOver = gameOver;
window.showUp = showUp;
window.holes = holes;
window.moles = moles;
window.showAndHide = showAndHide;
window.points = points;
window.updateScore = updateScore;
window.clearScore = clearScore;
window.whack = whack;
window.time = time;
window.setDuration = setDuration;
window.toggleVisibility = toggleVisibility;
window.setEventListeners = setEventListeners;
