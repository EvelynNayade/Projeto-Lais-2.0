import { Link } from "react-router-dom"
import logo from "../../img/logo.png"
import "../../style/componentes/Layout/navbar.sass"


function Navbar() {
    return(
        <nav id="navbar">
            <img className="logo" src={logo} alt="AvaSus"/>
            <ul >
                <li >
                    <Link to='/'>Início</Link> 
                </li>
                <li >
                    <Link to='/sobre'>Sobre Nós</Link> 
                </li>
                <li >
                    <Link to='/cursos'>Cursos</Link> 
                </li>
                <li >
                    <Link to='/parceiros'>Parceiros</Link> 
                </li>
                <li >
                    <Link to='/transparencia'>Transparência</Link> 
                </li>
                <li>
                    <Link to='/contato'>Contato</Link>
                </li>
            </ul>
            <div className="botoes">
                <input type={"search"} placeholder={"Busca por um assunto..."}></input>
                <Link className='entrar' to ='/entrar'> Entrar </Link>
                <Link className="cadastrar" to ='/cadastrar'> Cadastrar </Link>
            </div>
            
        </nav>

    )   
}

export default Navbar