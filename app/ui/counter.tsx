 'use client'

import { useState } from "react";

const Counter = () => {

       const [count,setCount] = useState(0);

    return (
        <div className="h-svh flex justify-center items-center">
               <div>
                       <div>
                          <h1 className="text-4xl">{count}</h1>
                       </div>
                       <div>
                           <button className="text-xl bg-amber-500 text-black font-bold rounded-lg"  onClick={()=> setCount(count-1)}>Decrement</button>
                           <button className="text-xl bg-green-500 text-black font-bold rounded-lg"  onClick={()=> setCount(count+1)}>Increment</button>
                       </div>
               </div>
        </div>
    );
};

export default Counter;