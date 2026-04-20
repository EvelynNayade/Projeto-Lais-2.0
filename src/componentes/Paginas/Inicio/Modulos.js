import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';


import "../../../style/componentes/Paginas/Modulos.sass";
import CardCurso from './CardCurso';


function Modulos() {
    const [filtro, setFiltro] = useState("matriculados")
    const [curso, setCurso] = useState([]);
    useEffect (() =>{
        fetch(`http://localhost:3004/cursos?_sort=${filtro}&_order=desc&_limit=3`,{
        method: "GET",
        headers:{
            'Content-Type': 'aplication/json'
        }
    }).then((resp) => resp.json())
    .then((data)=>{
        setCurso(data)
    })
    .catch((err) => console.log(err))

    },[filtro])

    function goToPop(){
        setFiltro("matriculados")
    }
    function goToAv(){
        setFiltro("avaliacao")
    }
    function goToRec(){
        setFiltro("criado_em")
    }

        return ( 
            <div id="modulos">
                <h2>Módulos Educaionais</h2>
                <ul>
                    <li onClick={goToPop} >
                        Mais Poulares
                        {filtro=="matriculados" &&
                            <hr/>
                        }
                    </li>
                    <li onClick={goToAv}>
                        Mais Bem Avaliados
                        {filtro=="avaliacao" &&
                            <hr/>
                        }
                    </li>
                    <li onClick={goToRec}>
                        Mais Recentes
                        {filtro=="criado_em" &&
                            <hr/>
                        }
                    </li>
                </ul>
                {curso.map((curso) => <CardCurso key={curso.id} curso={curso}/>)}
                <div className='verMais'>
                    <Link className="verCurso" to ='/cursos'> Ver Mais </Link>    
                </div>
            </div> 
        );
    }
    
export default Modulos;