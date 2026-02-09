import { useSelector } from "react-redux"
import { useDispatch } from "react-redux";
import { increment, decrement, changeByValue, changeName } from "./store/features/counter/counterSlice";
import { useEffect, useState } from "react";
import { fetchUser } from "./store/features/user/userSlice";

function App() {

  const [val, setVal] = useState(0)

 const data = useSelector(state => state.user.users)
 console.log(data);
 
 

 const dispatch = useDispatch()

 useEffect(() => {
  dispatch(fetchUser())
 })

 const Inc = () => {
  dispatch(increment())
 }

 const dec = () => {
  dispatch(decrement())
 }

 const handlevalue = () => {
  dispatch(changeByValue(val))
 }

 


  return (
    <>
    <input onChange={(e) => dispatch(changeName(e.target.value))}/>
  <input onChange={(e) => setVal(e.target.value)} placeholder="enter"/>
  <button onClick={handlevalue}>VALUE DE DO</button>
   <h1>{data}</h1>
   <button onClick={Inc}>INCREMENT</button>
   <button onClick={dec}>INCREMENT</button>

    </>
  )
}

export default App
