import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import First from "./components/first"

function App(){
    const [name,setName]=useState("Kartik");
    return (
        <>
        <h2>Parent</h2>
        <First name={name}/>
        </>
    )

}
// w/o using useContext and global file  we had to pass our prop from main to third
const reactRoot=ReactDOM.createRoot(document.getElementById("root"));
reactRoot.render(<App/>);