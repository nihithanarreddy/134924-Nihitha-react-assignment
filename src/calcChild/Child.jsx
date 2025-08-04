import React from 'react';

export default function Child(props) {
  return (
    <div>
        
      <button onClick={() => props.calc('+')}>+</button>
      <button onClick={() => props.calc('-')}>-</button>
      <button onClick={() => props.calc('*')}>*</button>
      <div>Result: {props.answer}</div>
    </div>
  );
}
