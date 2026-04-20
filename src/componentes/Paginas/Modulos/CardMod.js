import { BsFillPeopleFill } from "react-icons/bs";
import { MdSchedule } from "react-icons/md";
import { Link } from "react-router-dom";
import { FaStar, FaRegStar, FaStarHalfAlt } from "react-icons/fa";

import "../../../style/componentes/Paginas/CardModulo.sass"

function CardMod({curso}) {

    let titulo = curso.titulo
    if(titulo.length > 60){
        titulo = [];
        for (let i=0;i<59;i++ ){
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
        estrelas.push(<FaRegStar />)
        }   
    } else if(halfStarempty < star) {
        estrelas.push(<FaStarHalfAlt/>)
        for(let i = fullStar+1; i<5; i++){
        estrelas.push(<FaRegStar />)
        }   
    }   else {
        for(let i = fullStar; i<5; i++){
            estrelas.push(<FaRegStar />)
            } 
    }
    

    return ( 
        <div id="cardMod">
            <img src={curso.capa}></img>
            <h3>{titulo}</h3>
            <p className="parceiros">{curso.parceiros}</p>
            <div className="estatistica">
                <BsFillPeopleFill/> <p>{curso.matriculados.toLocaleString('pt-BR')}</p>
                <MdSchedule/> <p>{curso.duracao }</p>
                {estrelas} <p>{star.toLocaleString('pt-BR')}</p>
            </div>
            <p className="resumo"> {curso.resumo} </p>
            <div className="link"><Link to={`/curso/${curso.id}`} className="verMais"> Ver Curso</Link></div>
            
        </div>
     );
}

export default CardMod;