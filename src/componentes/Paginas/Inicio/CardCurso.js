import {BsFillPeopleFill} from "react-icons/bs"
import {MdSchedule} from  "react-icons/md";
import { FaStar, FaRegStar, FaStarHalfAlt } from "react-icons/fa";
import { Link } from "react-router-dom"

import "../../../style/componentes/Paginas/CardCurso.sass";
function CardCurso({curso}){
    let titulo = curso.titulo
    if(titulo.length > 43){
        titulo = [];
        for (let i=0;i<42;i++ ){
            titulo[i] = curso.titulo[i]
        }
        titulo.push('...')
    }
    const star = parseFloat(curso.avaliacao)
    const fullStar = Math.trunc(star);
    const halfStarfull = fullStar+0.75;
    const halfStarempty = fullStar+0.25;
    let estrelas = [];
    for(let i = 0; i<fullStar; i++){
        estrelas.push(<FaStar key={i}/>)
    }
    if(halfStarfull < star) {
        estrelas.push(<FaStar/>)
        for(let i = fullStar+1; i<5; i++){
        estrelas.push(<FaRegStar key={i}/>)
        }   
    } else if(halfStarempty < star) {
        estrelas.push(<FaStarHalfAlt/>)
        for(let i = fullStar+1; i<5; i++){
        estrelas.push(<FaRegStar key={i}/>)
        }   
    }   else {
        for(let i = fullStar; i<5; i++){
            estrelas.push(<FaRegStar key={i}/>)
            } 
    }

    return(
        <div id="card">
            <img id="capa" src={curso.capa}></img>
            <div className="info">
                <p className="titulo">{titulo}</p>
                <p className="parceiros">{curso.parceiros}</p>
            </div>
            <div className="estatistica">
                <BsFillPeopleFill/> <p className="texto">{curso.matriculados.toLocaleString('pt-BR')}</p>
                <MdSchedule/> <p className="texto">{curso.duracao}</p>
                {estrelas} <p className="texto">{star.toLocaleString('pt-BR')}</p>
            </div>  
            <div>
            <Link className="verCurso" to={`/curso/${curso.id}`}> Ver Módulo </Link>
            </div>
        </div>
    )
}

export default CardCurso