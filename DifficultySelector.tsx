
import React from 'react';
import { Difficulty } from '../types';

interface DifficultySelectorProps {
    onSelectDifficulty: (difficulty: Difficulty) => void;
}

const DifficultySelector: React.FC<DifficultySelectorProps> = ({ onSelectDifficulty }) => {
    const difficulties = [
        { level: Difficulty.Easy, color: 'bg-green-500', hover: 'hover:bg-green-600' },
        { level: Difficulty.Medium, color: 'bg-yellow-500', hover: 'hover:bg-yellow-600' },
        { level: Difficulty.Hard, color: 'bg-red-500', hover: 'hover:bg-red-600' },
    ];

    return (
        <div className="flex flex-col items-center justify-center p-8 space-y-6 bg-white rounded-xl shadow-lg animate-fade-in">
            <h2 className="text-3xl font-bold text-gray-700">Choose your challenge!</h2>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                {difficulties.map(({ level, color, hover }) => (
                    <button
                        key={level}
                        onClick={() => onSelectDifficulty(level)}
                        className={`w-48 text-white font-bold py-4 px-6 rounded-lg text-xl shadow-md transform transition-transform duration-200 hover:scale-105 ${color} ${hover}`}
                    >
                        {level}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default DifficultySelector;
