import { useState, useEffect } from 'react';
import axios from 'axios';
import Quiz from './components/Quiz';
import Result from './components/Result';
import './App.css';

function App() {
  const [questions, setQuestions] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [scoreData, setScoreData] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:5000/api/quiz')
      .then(res => setQuestions(res.data))
      .catch(err => console.error("Can't load quiz", err));
  }, []);

  const startQuiz = () => setQuizStarted(true);
  const resetQuiz = () => {
    setQuizStarted(false);
    setScoreData(null);
  };

  const handleQuizComplete = (result) => {
    setScoreData(result);
  };

  return (
    <div className={`app ${darkMode ? 'dark' : ''}`}>
      <header>
        <h1>Quiz Time!</h1>
        <button 
          className="theme-btn" 
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? 'Light' : 'Dark'}
        </button>
      </header>

      {!quizStarted && !scoreData && (
        <div className="start-screen">
          <h2>Ready for a challenge?</h2>
          <button className="start-btn" onClick={startQuiz}>
            Start Quiz
          </button>
        </div>
      )}

      {quizStarted && !scoreData && questions.length > 0 && (
        <Quiz 
          questions={questions} 
          onComplete={handleQuizComplete}
          totalTime={80} // seconds
        />
      )}

      {scoreData && (
        <Result 
          scoreData={scoreData} 
          onRestart={resetQuiz}
        />
      )}
    </div>
  );
}

export default App;