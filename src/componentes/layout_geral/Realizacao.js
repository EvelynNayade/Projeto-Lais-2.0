import logoURFN from '../../img/logotipo_negativo.png'
import logoLAIS from "../../img/1-branca.png"

import '../../style/componentes/Layout/realizacao.sass'

function Realizacao() {
    return (  
        <div id="realizacao">
            <h3>Realização</h3>
            <div>
                <img src={logoLAIS} alt="Logo LAIS"/>
                <img src={logoURFN} alt="Logo URFN"/>
            </div>
        </div>
        );
}

export default Realizacao;