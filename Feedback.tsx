import React from 'react';

interface FeedbackProps {
    isCorrect: boolean | null;
    correctAnswer: number;
}

const CorrectIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
);

const IncorrectIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const Feedback: React.FC<FeedbackProps> = ({ isCorrect, correctAnswer }) => {
    if (isCorrect === null) {
        return <div className="min-h-[3rem]"></div>; // Placeholder for layout stability
    }

    const feedbackClasses = isCorrect
        ? 'bg-green-100 text-green-700'
        : 'bg-red-100 text-red-700';
    
    const message = isCorrect ? 'Awesome! You got it!' : `Sorry baby try next time. The answer was ${correctAnswer}.`;
    const Icon = isCorrect ? CorrectIcon : IncorrectIcon;

    return (
        <div className={`flex items-center justify-center text-center space-x-2 p-2 rounded-lg font-semibold text-lg transition-opacity duration-300 ${feedbackClasses} min-h-[3rem]`}>
            <Icon />
            <span>{message}</span>
        </div>
    );
};

export default Feedback;