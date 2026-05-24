import React from 'react'

const Navbar = (props) => {
  return (
    <nav className='navbar'>
      <div className='left'>
        <h2>Kanban Board</h2></div>
      <div className='right'>
        <button onClick={() => props.setShowAdd(prev => !prev)}>Add new Task</button>
      </div>
    </nav>
  )
}

export default Navbar
