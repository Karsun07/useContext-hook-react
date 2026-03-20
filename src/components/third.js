import GlobalContext from "./global";
import { useContext } from "react";
function Third(){
    const {counts,setCounts}=useContext(GlobalContext);
    return (
        <>
        <h1>This is third:{counts}</h1>
        </>
    )
}
export default Third;
