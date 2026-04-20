import Carrossel from "./Carrossel"
import Modulos from "./Modulos"

import "../../../style/componentes/Paginas/Inicio.sass"
import CardParceiros from "./CardParceiros"

function Inicio (){
    return(
    <div id="inicio">
      <div className="carrossel">
        <Carrossel/>
      </div>
      <Modulos/>
      <CardParceiros/>
    </div>
    )
}

export default Inicio