"use client";
import { useState } from "react";

export default function Page() {
  const [count,setCount] = useState(0);
  return (
    <div className="flex flex-col m-20">
      <h1 className="text-3xl font-black">Counter Page</h1>
      <div className="flex gap-4">
      <button className="bg-blue-500 text-white p-2 rounded" onClick={() => setCount(count + 1)}
        >Increment</button>
      <h2>Count: {count}</h2>
        </div>
    </div>
  );
}