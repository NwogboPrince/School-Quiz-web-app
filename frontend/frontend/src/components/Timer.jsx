export default function Timer({ timeLeft, totalTime }) {
    const percentage = (timeLeft / totalTime) * 100;
    const color = percentage > 50 ? 'green' : percentage > 20 ? 'orange' : 'red';

    return (
        <div className="timer-container">
            <div className="timer-bar" style={{ width: 
                `${percentage}%`, backgroundColor: color }}></div>
            <span className="timer-text">{timeLeft}s</span>
        </div>
    );
}