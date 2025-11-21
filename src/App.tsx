import React, { useState } from 'react';
import Ball from './components/Ball';

const DEFAULT_NUMBERS = [5, 11, 16, 23, 32];

const App: React.FC = () => {
    const [numbers, setNumbers] = useState<number[]>(DEFAULT_NUMBERS);

    const generateNumbers = () => {
        const set = new Set<number>();
        while (set.size < 5) {
            const num = Math.floor(Math.random() * (36 - 5 + 1)) + 5;
            set.add(num);
        }
        setNumbers(Array.from(set).sort((a, b) => a - b));
    };

    return (
        <div style={{ padding: 30, textAlign: 'center' }}>
            <button
                onClick={generateNumbers}
                style={{
                    marginBottom: 20,
                    padding: '10px 20px',
                    fontSize: 16,
                    backgroundColor: '#2196f3',
                    color: '#fff',
                    transition: 'backgroundColor 0.3',
                    border: 'none',
                    borderRadius: 5,
                    cursor: 'pointer',
                }}
            >
                New numbers
            </button>
            <div style={{ display: 'flex', gap: 20, justifyContent: 'center' }}>
                {numbers.map((num) => (
                    <Ball key={num} number={num} />
                ))}
            </div>
        </div>
    );
};

export default App;
