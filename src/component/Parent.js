import React from 'react'
import Child from './Child';

const  Parent= ({userName}) => {
  return (
    <div>
        <Child userName={userName} />
    </div>
  )
}

export default Parent;