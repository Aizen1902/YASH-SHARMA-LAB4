// Prompt Quizzer - Web Dev I Lab Assignment 4

// Store quiz questions and answers in an array.
const quizQuestions = [
  {
    question: "What is the capital of France?",
    answer: "paris"
  },
  {
    question: "Which planet is known as the Red Planet?",
    answer: "mars"
  },
  {
    question: "What is 5 + 7?",
    answer: "12"
  },
  {
    question: "Who was the first President of the United States?",
    answer: "george washington"
  },
  {
    question: "Which language is used to style web pages?",
    answer: "css"
  },
  {
    question: "Which language is used to add interactivity to web pages?",
    answer: "javascript"
  }
];

// Function to run the quiz.
function runQuiz() {
  let score = 0;

  // Ask each question one by one.
  for (let i = 0; i < quizQuestions.length; i++) {
    let userAnswer = prompt(quizQuestions[i].question);

    // Stop if the user presses Cancel.
    if (userAnswer === null) {
      alert("Quiz cancelled.");
      break;
    }

    // Convert the answer to lowercase and remove extra spaces.
    userAnswer = userAnswer.toLowerCase().trim();

    // Check the answer.
    if (userAnswer === quizQuestions[i].answer) {
      score++;
      alert("Correct answer!");
    } else {
      alert("Wrong answer! Correct answer: " + quizQuestions[i].answer);
    }
  }

  // Display the final score.
  alert("Quiz completed! Your final score is " + score + " out of " + quizQuestions.length + ".");
}

// Start the quiz.
runQuiz();
