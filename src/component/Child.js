import React from 'react'
import GrandChild from './GrandChild'

const Child = ({userName}) => {
  return (
    <div>
        <GrandChild userName={userName} />
    </div>
  )
}

export default Child