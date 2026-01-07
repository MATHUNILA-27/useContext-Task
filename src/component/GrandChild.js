import React from 'react'

const GrandChild = ({userName}) => {
  return (
    <div>
        <h2>Grand Child Component</h2>
        <p>Username:{userName}</p>
    </div>
  )
}

export default GrandChild