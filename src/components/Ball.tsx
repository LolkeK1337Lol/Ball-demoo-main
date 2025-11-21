import React from 'react';

interface BallProps {
    number: number;
}

const Ball: React.FC<BallProps> = ({ number }) => {
    return (
        <div
            style={{
                width: 50,
                height: 50,
                borderRadius: '50%',
                backgroundColor: '#ff9800',
                color: 'white',
                fontSize: '19px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
            }}
        >
            {number}
        </div>
    );
};

export default Ball;
