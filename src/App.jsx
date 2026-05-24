import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Section from './components/Section'

function App() {
  const [count, setCount] = useState(0)
  const [isAddingTask, setIsAddingTask] = useState(false);

  return (
    <>
      <div className='main'>
        <Navbar 
          showAdd={isAddingTask} 
          setShowAdd={setIsAddingTask} 
        />

        <Section 
          showAdd={isAddingTask} 
          setShowAdd={setIsAddingTask}
        />
      </div>
    </>
  )
}

export default App