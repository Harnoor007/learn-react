//States - Variable that watches for changes
//Hooks -Special functions in react that let u tap into react features for state management, eg useState, useEffect
//Props - arguments sent to the components

import { useEffect, useState } from "react"

const Card = ({ title }) => {
  const [count, setCount] = useState(0) 
  const [hasLiked, setHasLiked] = useState(false)

  useEffect(() => {
    console.log(`${title} has been liked: ${hasLiked}`)
  })

  return (
    <div className="card" onClick={() => setCount(count+1)}>
      <h2>{title} <br/> {count}</h2>
      <button onClick={() => {setHasLiked(!hasLiked)}}>
        {hasLiked ? 'Liked' : 'Like'}
      </button>
    </div>
  )
}

const App = () => {

  return (
    <div className="card-container">
      <h2>Functional Arrow Component</h2>
      <Card title="Star Wars" isCool={true} rating={5}/>
      <Card title="Deadpool"/>
      <Card title="Lion Kind"/>
    </div>
  )
}

export default App
