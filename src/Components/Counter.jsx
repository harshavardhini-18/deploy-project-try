import React from 'react'
import { useState } from 'react'

function Counter() {
  // let count = 0;
  // let result = useState(0);
  // console.log(result); //[0, f]
  const [count, setCount] = useState(0); // count - state variable,
  //  setCount - function to update the state variable 
  //array destructuring 

  function increment() {
    setCount(count + 1);
  }
  
  return (
   <>
   <p>Count {count}</p>
   <button onClick={increment}>+</button>
   </>
  )

}

export default Counter