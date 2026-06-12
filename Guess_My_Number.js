
// console.log(document.querySelector(".message").textContent);
// document.querySelector(".message").textContent = "Yay!🎊 you got it";

// document.querySelector(".number").textContent = 13;

// document.querySelector(".guess").value = 23;
// console.log(document.querySelector(".guess").value);

// Event Handler
let secretNum = Math.trunc(Math.random() * 30) + 1;
let score = 20;
let highScore = 0;

document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  console.log(guess, typeof guess);

// If there are no input
  if (!guess) {
    document.querySelector('.message').textContent = "No Number";

  // When player wins
  } else if (guess === secretNum) {
    document.querySelector('.message').textContent = "Yay!🎊 you got it";
    document.querySelector('.number').textContent = secretNum;

    document.querySelector('body').style.backgroundColor = '#60b347';
    document.querySelector('.number').style.width = '30rem';

    if (score > highScore) {
      highScore = score;
      document.querySelector('.highscore').textContent = highScore;
    }


    // When guessed number is too high
  } else if (guess > secretNum) {
    if (score > 1) {
      document.querySelector('.message').textContent = "Too High";
      score--;
      document.querySelector('.score').textContent = score;
    }else {
      document.querySelector('.message').textContent = "You lost the game";
      document.querySelector('body').style.backgroundColor = '#D9534F';
    }

    // when guessed number is too low
  } else if (guess < secretNum) {
    if (score > 1) {
      document.querySelector('.message').textContent = "Too Low";
      score--;
      document.querySelector('.score').textContent = score;
    }else {
      document.querySelector('.message').textContent = "You lost the game";
      document.querySelector('body').style.backgroundColor = '#D9534F';
    }
  }
      
});

// Again Button Part
document.querySelector('.again').addEventListener('click', function () {
      score = 20;
      secretNum = Math.trunc(Math.random() * 30) + 1;

      document.querySelector('.message').textContent = "Try Guessing the correct Number"
      document.querySelector('.score').textContent = score;
      document.querySelector('.message').innerHTML = ' Try Guessing the corect Number <img src="./Wink.gif" width="50" heigth="20">';
      document.querySelector('.number').textContent = '?';
      document.querySelector('.guess').value = '';
      document.querySelector('.body').style.backgroundColor = '#222';
      document.querySelector('.body').style.width = '15rem';
});

