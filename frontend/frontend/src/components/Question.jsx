export default function Question({ question, selected, onAnswer }) {
    return (
        <div className="question-card">
            <h2>{question.question} </h2>
            <div className="options">
                {question.options.map(option => (
                    <label
                    key={option}
                    className={`option ${selected === option ? 'selected' : ''}`}>
                        <input
                        type="radio"
                        name={`q-${question.id}`}
                        value={option}
                        checked={selected === option}
                        onChange={() => onAnswer(question.id, option)} />
                        {option}
                    </label>
                ))}
            </div>
        </div>
    );
}