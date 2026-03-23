import {useState } from 'react';

export default function StatusButton({ status, onClick }) {
    const [completed, setCompleted] = useState(false);

    return (
        <button onClick={() => {
            setCompleted(!completed);
            onClick();
        }} style={{ backgroundColor: completed ? 'green' : 'red' }}>
            {completed ? 'Completed' : 'Incomplete'}
        </button>
    );
}
