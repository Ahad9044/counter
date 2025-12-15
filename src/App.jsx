import React, { useState } from 'react'

const App = () => {
  const [count, setCount] = useState(0)
  const handleDecrement = () => {
    setCount(count => count - 1)
  }
  const handleIncrement = () => {
    setCount((prev) => prev + 1)
  }
  return (
    <div>
      <h1>

        Counter App
      </h1>
      <div style={{margin: 10 , marginLeft:48}}>
       Count: {count}
      </div>
      <div>
      <button onClick={handleIncrement}> Increment</button>
      <button onClick={handleDecrement}> Decrement</button>
      </div>
    </div>
  )
}

export default App
