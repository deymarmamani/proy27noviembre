import "./estilo.css"
function Proyecto1(props){
    return(
        <div className="padre">
            <h1>
                {props.tit}
            </h1>
            <h2>
                hola{props.nom}
            </h2>
        </div>
    )
}
export default Proyecto1;