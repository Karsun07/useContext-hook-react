import GlobalContext from "./global";
import { useContext } from "react";
function Fourth(){
    const value = useContext(GlobalContext);

    return(
        <>
        <h1>Me hu : {value}</h1>
        </>
    )
}
export default Fourth;