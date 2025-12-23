import React from 'react'
import {useSelector,useDispatch} from 'react-redux'
import { addToProduct } from './redux/action/productAction'
const App = () => {
  const dispatch=useDispatch()
  const state=useSelector((state)=>{
    return state
  })
  console.log(state)
  return (
    <div>
      <button onClick={()=>dispatch(addToProduct({name:"vishal",age:21}))}>add to cart</button>
    </div>
  )
}

export default App