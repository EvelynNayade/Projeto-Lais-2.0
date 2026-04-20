import '../../style/componentes/Paginas/Cabecalho.sass'
import { Link } from "react-router-dom";

function Cabecalho({capa, titulo, parceiros}) {
    return ( 
        <div id="cabecalho">
            <img src={capa} alt ={titulo}/>
            <div className="texto">
                <ul>
                    <li>
                        <Link to="/">Início</Link>
                    </li>
                    <li>
                       /
                    </li>
                    <li>
                        <Link to="/cursos">Cursos</Link>
                    </li>
                    <li>
                        /
                    </li>
                    <li>
                        {titulo}
                    </li>
                </ul>
                <h1>{titulo}</h1>
                <h3>{parceiros}</h3>            
            </div>
        </div>
     );
}

export default Cabecalho;