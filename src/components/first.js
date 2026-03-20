import Second from "./second";
function First({name}){
    return (
       <>
        <h1>This is first</h1>
        <Second name={name}/>
       </>
    )
}
export default First;