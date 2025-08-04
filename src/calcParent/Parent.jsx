import React, { useState } from 'react';
import Child from '../calcChild/Child';

export default function Parent() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const [answer, setAnswer] = useState(null);

  const valueA = (event) => {
    setA(Number(event.target.value));
  };

  const valueB = (event) => {
    setB(Number(event.target.value));
  };

  const calculate = (button) => {
    let result;
    if (button === '+') result = a + b;
    else if (button === '-') result = a - b;
    else if (button === '*') result = a * b;

    setAnswer(result);
  };

  return (
    <div>
        <h1> (+,-,*)Operations</h1>
      <input type="number" placeholder="Enter first number" onChange={valueA} /><br />
      <input type="number" placeholder="Enter second number" onChange={valueB} /><br />
      <Child calc={calculate} answer={answer} />
    </div>
  );
}
