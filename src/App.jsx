import React from "react";
import LoadingSpinner from "./components/LoadingSpinner.jsx";
import "./index.css";

export default function App() {
  return (
    <div>
      <LoadingSpinner />
    </div>
  );
}


// import {useState} from "react";

// export default function App() {

//     const [score,setScore] = useState(0);

//     function Counter() {

//         setScore(score + 1);
        
//     }

//     return (
//         <main className="bg-gray-600 min-h-screen flex flex-col justify-center items-center text-lime-600">
//             <h1>score: {score} </h1>

//             <button onClick={Counter} className="bg-lime-600 text-gray-900 px-4 py-2 rounded-md mt-4 hover:bg-lime-700 transition">
//                 Click me
//             </button>
//         </main>
//     );
// }
