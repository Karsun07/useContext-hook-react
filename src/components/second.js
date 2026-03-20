import Third from "./third";
function Second({name}){
    return (
        <>
        <h1>This is second</h1>
        <Third name={name}/>
        </>
    )

}
export default Second;