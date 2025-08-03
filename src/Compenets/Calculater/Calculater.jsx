import React, { useState } from 'react';
import './Calculater.css'
import { evaluate } from 'mathjs'; // <-- You missed this import

const Calculater = () => {
    const [inputValue, setInputValue] = useState([]);
    const [result, setResult] = useState('');

    const handleReStart = () => {
        setInputValue([]);
        setResult('');
    };

    const equalResult = () => {
        const expression = inputValue.join('');
        try {
            const output = evaluate(expression);
            setResult(output);
            setInputValue([]); // clear input
        } catch (error) {
            setResult("Error");
        }
    };

    const handleClick = (value) => {
        const newList = [...inputValue, value];
        setInputValue(newList);
        setResult(''); // Clear previous result on new input
    };

    return (
        <div className='main'>
           <div className="group">
            <input type="text" value={inputValue.join('') || result} readOnly /><br />
            <button onClick={() => handleClick(1)}>1</button>
            <button onClick={() => handleClick(2)}>2</button>
            <button onClick={() => handleClick(3)}>3</button>
            <button onClick={() => handleClick('+')}>+</button><br />
            <button onClick={() => handleClick(4)}>4</button>
            <button onClick={() => handleClick(5)}>5</button>
            <button onClick={() => handleClick(6)}>6</button>
            <button onClick={() => handleClick('-')}>-</button><br />
            <button onClick={() => handleClick(7)}>7</button>
            <button onClick={() => handleClick(8)}>8</button>
            <button onClick={() => handleClick(9)}>9</button>
            <button onClick={() => handleClick('*')}>*</button><br />
            <button onClick={handleReStart}>reset</button>
            <button onClick={() => handleClick(0)}>0</button>
            <button onClick={equalResult}>=</button>
        </div>
        </div>
    );
};

export default Calculater;
