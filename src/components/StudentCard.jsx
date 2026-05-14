import React from "react";


function StudentCard({name,children}) {
  return (
    <div>
       <h1>{name}</h1>
       {children}
        

      
    </div>
  )
}

export default StudentCard
