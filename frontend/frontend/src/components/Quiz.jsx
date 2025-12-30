import { useState, useEffect } from "react";
import Question from './Question';
import Timer from './Timer';
import axios from 'axios';
import '../App.css';

function Quiz({ questions, onComplete, totalTime }) {

    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [timeLeft, setTimeLeft] = useState(totalTime);

    useEffect(() => {
        if (timeLeft === 0) {
            submitQuiz();
            return;
        }

        const timer = setInterval(() => {
            setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft]);

   const handleAnswer = (questionsId, answer) => {
    setAnswers(prev => ({
        ...prev, [questionsId] : answer
    }));
   };

   const nextQuestion = () => {
        if (currentIndex < questions.length - 1) {
            setCurrentIndex(i => i + 1);
        } else {
            submitQuiz();
        }
    }

   const submitQuiz = async () => {
    try {
        const res = await axios.post('http://localhost:5000/api/quiz/submit', answers);
        onComplete(res.data);
    } catch (error) {
        console.error("Error submitting quiz", error);
        alert("Could not submit quiz. Please try again.");
    }
   };

   const progress = ((currentIndex + 1) / questions.length) * 100;
   return (
    <div className="quiz-container">
        <div className="progress-bar">
            <div className="progress" style={{ width: `${progress}`}}></div>
        </div>

        <Timer timeLeft={timeLeft} totalTime={totalTime}/>

        <Question 
         question={questions[currentIndex]}
         selected={answers[questions[currentIndex].id]}
         onAnswer={handleAnswer}
         />

         <div className="quiz-footer">
            <span> Questions {currentIndex + 1} of {questions.length}</span>
            <button className="next-btn" onClick={nextQuestion} disabled={timeLeft === 0}>
                {currentIndex === questions.length -1 ? 'submit' : 'Next'}
            </button>
            </div>
    </div>
   );


}

export default Quiz;
