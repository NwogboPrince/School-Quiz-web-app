const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// QUIZ DATA 
const quizData = [
    {
        id: 1,
        question: "What is the capital of France?",
        options: ["Berlin", "Madrid", "Paris", "Rome"],
        correctAnswer: "Paris"
    },
    {
        id: 2,
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Saturn"],
        correctAnswer: "Mars"
    },
    {
        id: 3,
        question: "What is the largest ocean on Earth?",
        options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
        correctAnswer: "Pacific Ocean"
    },
    {
        id: 4,
        question: "What is 8 x 7?",
        options: ["54", "56", "58", "60"],
        correctAnswer: "56"
    },
    {
        id: 5,
        question: "Who is the first president of the United States?",
        options: ["Abraham Lincoln", "George Washington", "Thomas Jefferson", "John Adams"],
        correctAnswer: "George Washington"
    },
    {
        id: 6,
        question: "What is the chemical symbol for water?",
        options: ["O2", "H2O", "CO2", "NaCl"],
        correctAnswer: "H2O"
    },
     // Additional questions
  {
    id: 7,
    question: "What is the smallest prime number?",
    options: ["0", "1", "2", "3"],
    correctAnswer: "2"
  },
  {
    id: 8,
    question: "Which country hosted the 2016 Summer Olympics?",
    options: ["China", "Brazil", "UK", "Russia"],
    correctAnswer: "Brazil"
  },
  {
    id: 9,
    question: "What is the chemical symbol for gold?",
    options: ["Au", "Ag", "Gd", "Go"],
    correctAnswer: "Au"
  },
  {
    id: 10,
    question: "In computing, what does CPU stand for?",
    options: [
      "Central Processing Unit",
      "Computer Personal Unit",
      "Central Print Utility",
      "Compute Performance Unit"
    ],
    correctAnswer: "Central Processing Unit"
  },
  {
    id: 11,
    question: "Which language is primarily spoken in Brazil?",
    options: ["Spanish", "Portuguese", "French", "English"],
    correctAnswer: "Portuguese"
  },
  {
    id: 12,
    question: "What is the hardest natural substance on Earth?",
    options: ["Gold", "Iron", "Diamond", "Quartz"],
    correctAnswer: "Diamond"
  },
  {
    id: 13,
    question: "Which gas do plants primarily absorb for photosynthesis?",
    options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
    correctAnswer: "Carbon Dioxide"
  },
  {
    id: 14,
    question: "What is the square root of 81?",
    options: ["9", "8", "7", "6"],
    correctAnswer: "9"
  },
  {
    id: 15,
    question: "Who wrote 'Romeo and Juliet'?",
    options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
    correctAnswer: "William Shakespeare"
  },
  {
    id: 16,
    question: "What is the chemical formula for table salt?",
    options: ["NaCl", "KCl", "NaHCO3", "CaCl2"],
    correctAnswer: "NaCl"
  },
  {
    id: 17,
    question: "Which planet has the most moons observed as of now?",
    options: ["Earth", "Mars", "Jupiter", "Saturn"],
    correctAnswer: "Saturn"
  },
  {
    id: 18,
    question: "What is the capital city of Japan?",
    options: ["Seoul", "Beijing", "Tokyo", "Kyoto"],
    correctAnswer: "Tokyo"
  },
  {
    id: 19,
    question: "Which element has the chemical symbol 'Fe'?",
    options: ["Fluorine", "Iron", "Francium", "Fermium"],
    correctAnswer: "Iron"
  },
  {
    id: 20,
    question: "What is the largest desert in the world?",
    options: ["Sahara Desert", "Gobi Desert", "Arabian Desert", "Antarctic Desert"],
    correctAnswer: "Antarctic Desert"
  },
  {
    id: 21,
    question: "In which continent is the country of Nigeria located?",
    options: ["Asia", "Europe", "Africa", "Australia"],
    correctAnswer: "Africa"
  },
  {
    id: 22,
    question: "Which unit is used to measure electrical resistance?",
    options: ["Volt", "Ampere", "Ohm", "Watt"],
    correctAnswer: "Ohm"
  },
  {
    id: 23,
    question: "What is the powerhouse of the cell?",
    options: ["Nucleus", "Ribosome", "Mitochondrion", "Chloroplast"],
    correctAnswer: "Mitochondrion"
  },
  {
    id: 24,
    question: "Which ocean is the smallest by surface area?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    correctAnswer: "Arctic Ocean"
  },
  {
    id: 25,
    question: "What is the boiling point of water at sea level in Celsius?",
    options: ["90°C", "95°C", "100°C", "105°C"],
    correctAnswer: "100°C"
  }
];

// GET QUIZ QUESTIONS
app.get('/api/quiz', (req, res) => {
    const SafeQuestions = quizData.map(q => {
        const { correctAnswer, ...rest } = q;
        return rest;
    });
    res.json(SafeQuestions);
});

// SUBMIT QUIZ ANSWERS
app.post('/api/quiz/submit', (req, res) => {
    const userAnswers = req.body;

   const results = quizData.map(q => ({
        id: q.id,
        question: q.question,
        userAnswer: userAnswers[q.id] || "Not Answered",
        correctAnswer: q.correctAnswer,
        isCorrect: userAnswers[q.id] === q.correctAnswer
   }));

   const score = results.filter(r => r.isCorrect).length;

   res.json({ score, total: quizData.length, results });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})