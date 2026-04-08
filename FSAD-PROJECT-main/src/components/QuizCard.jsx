import React from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle, Clock, Target } from 'lucide-react';
import '../styles/QuizCard.css';

export const QuizCard = ({ quiz, courseId, completed = false, score = null }) => {
  return (
    <div className={`quiz-card ${completed ? 'completed' : ''}`}>
      <div className="quiz-icon">
        <HelpCircle size={32} />
      </div>

      <div className="quiz-content">
        <h4 className="quiz-title">{quiz.title}</h4>
        <p className="quiz-description">{quiz.description}</p>

        <div className="quiz-meta">
          <div className="meta">
            <HelpCircle size={14} />
            <span>{quiz.questions.length} questions</span>
          </div>
          <div className="meta">
            <Clock size={14} />
            <span>{quiz.timeLimit} min</span>
          </div>
          <div className="meta">
            <Target size={14} />
            <span>{quiz.passingScore}% pass</span>
          </div>
        </div>

        {completed && score !== null ? (
          <div className={`quiz-score ${score >= quiz.passingScore ? 'passed' : 'failed'}`}>
            Score: {score}%
          </div>
        ) : (
          <Link to={`/course/${courseId}/quiz/${quiz.id}`} className="quiz-btn">
            Start Quiz
          </Link>
        )}
      </div>
    </div>
  );
};
