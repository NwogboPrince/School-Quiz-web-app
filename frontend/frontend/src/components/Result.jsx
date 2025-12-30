export default function Result({ scoreData, onRestart }) {
    const percentage = Math.round((scoreData.score / scoreData.total) * 100);
    let message = "Keep practicing!";
    if (percentage >= 90) message = "Excellent work!";
    else if (percentage >= 75) message = "Great job!";
    else if (percentage >= 50) message = "Good effort!";    
    else message = "Try again!";

    return (
        <div className="result-screen">
            <h1>Your Result</h1>
            <div className="score-details">
                <span>{percentage}%</span>
                </div>
                <h2>{scoreData.score} / {scoreData.total}</h2>
                <p className="message">{message}</p>

                <div className="detailed-result">
                    <h3>Review your answers</h3>
                    {scoreData.results.map(r => (
                        <div key={r.id} className={`result-item ${r.isCorrect ? 'correct' : 'incorrect'}`}>
                            <p><strong>Q</strong>{r.question}</p>
                            <p><strong>Your answer:</strong> {r.userAnswer}</p>
                            {r.isCorrect ? null : (<p><strong>Correct answer:</strong> {r.correctAnswer}</p>)}
                        </div>
                    ))}
                </div>

            <button className="restart-btn" onClick={onRestart}>Restart Quiz</button>
        </div>
    );
}