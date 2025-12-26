import { useState } from "react";

function Count(){
    const [value,setValue]=useState(0);
    return(
        <>
        <p>count:{value}</p>
        <button onClick={()=>setValue(value+1)}>Increase</button>
        </>
    );
}
export default Count;