'use client';
import { useState } from "react";

import React from "react";

export default function ButtonPage() {
  const [count, setCount] = useState(0);    
  return (
    <>
    <button onClick={()=>{setCount(count + 1)}} className="bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-2 px-4 rounded">
      Click me
    </button>
    <p className="text-xl">{count}</p>
    </>
    
  );
} 