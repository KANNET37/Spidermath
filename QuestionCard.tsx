import React from 'react';
import Feedback from './Feedback';
import Celebration from './Celebration';

interface QuestionCardProps {
    question: string;
    userAnswer: string;
    onAnswerChange: (value: string) => void;
    onSubmit: () => void;
    isAnswered: boolean;
    isCorrect: boolean | null;
    correctAnswer: number;
}

const QuestionCard: React.FC<QuestionCardProps> = ({
    question,
    userAnswer,
    onAnswerChange,
    onSubmit,
    isAnswered,
    isCorrect,
    correctAnswer,
}) => {
    const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
            onSubmit();
        }
    };

    return (
        <div className="relative w-full max-w-md">
            {isCorrect && <Celebration />}
            <div className="w-full bg-white rounded-2xl shadow-xl p-6 md:p-8 space-y-6 text-center">
                <p className="text-xl md:text-2xl font-semibold text-gray-800 leading-relaxed min-h-[6rem] flex items-center justify-center">
                    {question}
                </p>
                
                <div className="space-y-4">
                    <input
                        type="number"
                        value={userAnswer}
                        onChange={(e) => onAnswerChange(e.target.value)}
                        onKeyPress={handleKeyPress}
                        disabled={isAnswered}
                        placeholder="Your answer"
                        className="w-full px-4 py-3 text-center text-2xl font-bold border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-rose-400 transition disabled:bg-gray-100 disabled:cursor-not-allowed"
                        aria-label="Answer input"
                    />
                    
                    <Feedback isCorrect={isCorrect} correctAnswer={correctAnswer} />

                    <button
                        onClick={onSubmit}
                        className={`w-full text-white font-bold py-3 px-6 rounded-lg text-xl shadow-md transform transition duration-200 hover:scale-105
                            ${isAnswered ? 'bg-rose-500 hover:bg-rose-600' : 'bg-pink-500 hover:bg-pink-600'}`}
                    >
                        {isAnswered ? 'Next Question' : 'Check Answer'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default QuestionCard;