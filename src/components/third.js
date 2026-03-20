import GlobalContext from "./global";
import { useContext } from "react";
function Third(){
    const data=useContext(GlobalContext);
    return (
        <>
        <h1>This is third:{data}</h1>
        </>
    )
}
export default Third;
