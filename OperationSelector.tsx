import React from 'react';
import { Operation } from '../types';

interface OperationSelectorProps {
    onSelectOperation: (operation: Operation) => void;
}

const operations = [
    { symbol: '+', name: 'Addition', op: Operation.Addition, color: 'bg-blue-500', hover: 'hover:bg-blue-600' },
    { symbol: '−', name: 'Subtraction', op: Operation.Subtraction, color: 'bg-green-500', hover: 'hover:bg-green-600' },
    { symbol: '×', name: 'Multiplication', op: Operation.Multiplication, color: 'bg-yellow-500', hover: 'hover:bg-yellow-600' },
    { symbol: '÷', name: 'Division', op: Operation.Division, color: 'bg-red-500', hover: 'hover:bg-red-600' },
];

const OperationSelector: React.FC<OperationSelectorProps> = ({ onSelectOperation }) => {
    return (
        <div className="flex flex-col items-center justify-center p-8 space-y-6 bg-white rounded-xl shadow-lg animate-fade-in">
            <h2 className="text-3xl font-bold text-gray-700">What do you want to practice?</h2>
            <div className="grid grid-cols-2 gap-4">
                {operations.map(({ symbol, name, op, color, hover }) => (
                    <button
                        key={name}
                        onClick={() => onSelectOperation(op)}
                        className={`flex flex-col items-center justify-center w-36 h-36 text-white font-bold rounded-lg shadow-md transform transition-transform duration-200 hover:scale-105 ${color} ${hover}`}
                        aria-label={`Select ${name}`}
                    >
                        <span className="text-5xl font-black">{symbol}</span>
                        <span className="mt-2 text-lg">{name}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default OperationSelector;
