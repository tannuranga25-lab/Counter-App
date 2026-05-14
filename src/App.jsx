import {useState } from 'react'

import './App.css'
// import StudentCard from './components/StudentCard'



function App() {
  const [count,setCount] = useState(0)
  return (
    <div>
      <button onClick={() => {

      setCount(count+5)

      

    }}>Increment
      
    </button>

    <button onClick={() => {

      setCount(count-5)

      

    }}>Decrement
      
    </button>


    <button onClick={() => {

      setCount(0)

      

    }}>Reset
      
    </button>
    {/* {count===0 && <p>Maximum Limit Reached </p>} */}

 
    

 <h1>count is {count}</h1>

  
      
    </div>
  )







  // <div>
  // //    <div>
  // //   <StudentCard name = 
  // //   "Rinki">
  // //     <h1>Course: BCA</h1>
  // //     <h2>Roll Number: 101</h2>
  // //     </StudentCard>
  // //      <StudentCard name = 
  // //   "Rinku">
  // //     <h1>Course: MCA</h1>
  // //     <h2>Roll Number: 102</h2>
  // //     </StudentCard>
 
  // // </div>

      
  // //   </div>

}

export default App



  



















