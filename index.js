import { select, input } from '@inquirer/prompts';
import chalk from 'chalk';

// ==================== TRIVIA QUESTIONS ====================
const questions = [
  {
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    answer: "Paris"
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    answer: "Mars"
  },
  {
    question: "What is the largest mammal in the world?",
    options: ["Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
    answer: "Blue Whale"
  },
  {
    question: "Who painted the Mona Lisa?",
    options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
    answer: "Leonardo da Vinci"
  },
  {
    question: "What is the chemical symbol for gold?",
    options: ["Go", "Gd", "Au", "Ag"],
    answer: "Au"
  }
];

// ==================== GAME STATE ====================
let score = 0;
let currentQuestion = 0;

// ==================== MAIN GAME FUNCTION ====================
async function startTriviaGame() {
  console.log(chalk.blue.bold("\n🎉 Welcome to the Trivia CLI Game! 🎉\n"));
  console.log(chalk.yellow("You have 5 questions. Good luck!\n"));

  // Optional: Simple overall timer (example: 2 minutes total)
  const gameTimer = setTimeout(() => {
    console.log(chalk.red("\n⏰ Time's up! Game over."));
    endGame();
  }, 120000); // 2 minutes

  for (let i = 0; i < questions.length; i++) {
    await askQuestion(questions[i]);
  }

  clearTimeout(gameTimer);
  endGame();
}

// ==================== ASK QUESTION ====================
async function askQuestion(q) {
  console.log(chalk.cyan(`\nQuestion ${currentQuestion + 1}: ${q.question}`));

  const answer = await select({
    message: "Choose your answer:",
    choices: q.options.map(option => ({
      name: option,
      value: option
    }))
  });

  if (answer === q.answer) {
    score++;
    console.log(chalk.green("✅ Correct!"));
  } else {
    console.log(chalk.red(`❌ Wrong! The correct answer was: ${q.answer}`));
  }

  currentQuestion++;
}

// ==================== END GAME ====================
function endGame() {
  console.log(chalk.blue.bold("\n🎯 Game Over!"));
  console.log(chalk.green(`Your final score: ${score} / ${questions.length}`));

  const percentage = Math.round((score / questions.length) * 100);
  console.log(chalk.yellow(`Accuracy: ${percentage}%`));

  if (percentage === 100) {
    console.log(chalk.green("🏆 Perfect score! Amazing job!"));
  } else if (percentage >= 80) {
    console.log(chalk.green("🌟 Great job!"));
  } else if (percentage >= 60) {
    console.log(chalk.yellow("👍 Not bad! Keep practicing."));
  } else {
    console.log(chalk.red("📚 Better luck next time!"));
  }

  process.exit(0);
}

// ==================== START THE GAME ====================
startTriviaGame();