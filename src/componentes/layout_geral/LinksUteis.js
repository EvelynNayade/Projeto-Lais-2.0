import LogoLais from '../../img/2-branca.png'
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';
import { Link} from 'react-router-dom';

import '../../style/componentes/Layout/linksUteis.sass'


function LinksUteis() {
    return (  
        <div id='linksUteis'>
            <img src={LogoLais} alt={"Logo LAIS"}/>
            <div className='lista_links'>
                <p>Links Úteis</p>
                <ul >
                    <li >
                        <Link to="/">Inicio</Link>
                    </li>
                    <li >
                        <Link to='/sobre_nos'>Sobre Nós</Link> 
                    </li>
                    <li >
                        <Link to='/cursos'>Módulos</Link> 
                    </li>
                    <li >
                        <Link to='/parceiros'>Parceiros</Link> 
                    </li>
                    <li >
                        <Link to='/transparencia'>Transparência</Link> 
                    </li>
                </ul>
            </div>
            <div className='redes'>
                <p>Redes Sociais</p>
                <ul >
                    <li >
                        <Link to="/"><FaFacebook/></Link>
                    </li>
                    <li >
                        <Link to='/'> <FaTwitter/> </Link> 
                     </li>
                    <li >
                        <Link to='/'><FaInstagram /></Link> 
                    </li>
                </ul>
            </div>

        </div>
    )
}

export default LinksUteis;