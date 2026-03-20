import React, { useState ,useContext} from "react";
import ReactDOM from "react-dom/client";
import First from "./components/first";
import GlobalContext from "./components/global";
import Fourth from "./components/fourth";

function App(){
    const [name,setName]=useState("Kartik");
    const [count,setCount]=useState(0);
    return (
        <>
        <Fourth/>
        <GlobalContext.Provider value={{counts:count,setCounts:setCount}}>
        <h2>Parent</h2>
        <First/>
        </GlobalContext.Provider>
        {/* GlobalContext.Provider will provide this info to the childrens of main only */}
        </>
    )

}
// w/o using useContext and global file  we had to pass our prop from main to third
const reactRoot=ReactDOM.createRoot(document.getElementById("root"));
reactRoot.render(<App/>);