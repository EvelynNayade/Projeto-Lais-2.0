import { FaStar, FaRegStar, FaStarHalfAlt } from "react-icons/fa";

function Estrelas({avaliacao}   ) {
    const star = parseFloat(avaliacao)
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
    return (<div>
        {estrelas} <p>{star.toLocaleString('pt-BR')}</p>
        </div>);
}

export default Estrelas;