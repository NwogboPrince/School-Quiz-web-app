# Quiz App

## About the Project

This is a full-stack quiz application built with Node.js and Express for the backend, and React for the frontend. The app provides an interactive quiz experience with a timer, progress tracking, and instant results with answer review.

## Description

The Quiz App allows users to take a timed quiz with multiple-choice questions covering various topics including geography, science, history, and general knowledge. Key features include:

- **Timed Quiz**: 80-second timer with visual countdown
- **Progress Tracking**: Visual progress bar showing completion status
- **Dark/Light Mode**: Toggle between themes for better user experience
- **Instant Results**: Immediate score calculation and detailed answer review
- **Responsive Design**: Works on different screen sizes

### Technical Stack

**Backend:**
- Node.js
- Express.js
- CORS for cross-origin requests

**Frontend:**
- React 19
- Axios for API calls
- CSS for styling

### Project Structure

```
quiz-app/
├── index.js                    # Backend server
├── package.json               # Backend dependencies
└── frontend/
    └── frontend/
        ├── public/
        │   ├── index.html
        │   ├── manifest.json
        │   └── robots.txt
        └── src/
            ├── App.js
            ├── App.css
            ├── components/
            │   ├── Quiz.jsx
            │   ├── Question.jsx
            │   ├── Result.jsx
            │   └── Timer.jsx
            └── ...
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd quiz-app
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd frontend/frontend
   npm install
   cd ../..
   ```

4. **Start the backend server**
   ```bash
   npm start
   ```
   The server will run on http://localhost:5000

5. **Start the frontend (in a new terminal)**
   ```bash
   cd frontend/frontend
   npm start
   ```
   The app will open at http://localhost:3000

## Usage

1. Click "Start Quiz" to begin
2. Answer each question by selecting an option
3. Use the "Next" button to proceed
4. Monitor the timer and progress bar
5. View your results and review answers after completion
6. Click "Restart Quiz" to try again

## API Endpoints

- `GET /api/quiz` - Fetch quiz questions
- `POST /api/quiz/submit` - Submit answers and get results

## Obstacles and Challenges

During development, several challenges were encountered and overcome:

### 1. State Management
**Challenge**: Managing quiz state across multiple components (questions, answers, timer, progress).
**Solution**: Used React's useState and useEffect hooks with proper state lifting to the App component.

### 2. Timer Implementation
**Challenge**: Creating a countdown timer that works across question navigation and auto-submits when time expires.
**Solution**: Implemented useEffect with setInterval for countdown, with cleanup to prevent memory leaks.

### 3. CORS Issues
**Challenge**: Frontend and backend running on different ports caused cross-origin request blocking.
**Solution**: Added CORS middleware to the Express server to allow requests from the frontend origin.

### 4. Answer Submission
**Challenge**: Ensuring all answers are properly collected and sent to the backend for scoring.
**Solution**: Used an answers object keyed by question ID, allowing for partial completion and "Not Answered" handling.

### 5. Responsive Design
**Challenge**: Ensuring the app works well on different screen sizes.
**Solution**: Used CSS flexbox and media queries for responsive layout.

### 6. Concurrent Server Processes
**Challenge**: Running both backend and frontend servers simultaneously during development.
**Solution**: Used separate terminals or background process management.

## Future Improvements

- Add user authentication and score persistence
- Implement different difficulty levels
- Add more question categories
- Include multimedia questions (images, audio)
- Add leaderboard functionality
- Implement question randomization

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License.