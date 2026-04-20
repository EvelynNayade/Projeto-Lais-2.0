import { useEffect, useState } from "react";
import { Link} from "react-router-dom";


import {BsFillPeopleFill} from "react-icons/bs"
import {FaFileUpload, FaGraduationCap, FaMoneyBill} from "react-icons/fa";
import {TbCertificate} from "react-icons/tb"


function Transparencia(){
    const [transparencia, setTransparencia] = useState([]);
    
    useEffect (() =>{
        fetch("http://localhost:5000/transparecia",{
        method: "GET",
        headers:{
            'Content-Type': 'aplication/json'
        }
    }).then((resp) => resp.json())
    .then((data)=>{
        setTransparencia(data)
    })
    .catch((err) => console.log(err))  
    },[])
        const dados = transparencia.dados_gerais
        const usuarios_curso = transparencia.usuarios_por_curso
       
        return (
        <div >
            
                <nav >
                    <ul>
                        <li>
                           <Link to="/">Início</Link>
                        </li>
                        <li>
                            /
                        </li>
                        <li>
                            Transparencia
                        </li>
                    </ul>
                </nav>
           
            <div >
            <h1>Transparência</h1>
            <div >
                <h3>Dados Gerais</h3>
                <div >
                    <div >
                        <div >
                        <p><BsFillPeopleFill /></p>
                        <p> Total de usuários registrados</p>
                        </div>
                    </div>
                    <div >
                        <div >
                        <p><FaFileUpload /></p>
                        <p>Inscrições realizadas</p>
                        </div>  
                    </div>
                    <div >
                        <div >
                        <p><FaGraduationCap /></p>
                        <p>Cursos ativos</p>
                        </div>
                        
                    </div>
                    <div >
                        <div >
                        <p><TbCertificate/></p>
                        <p>Direito à Certificação</p>
                        </div>
                        
                    </div>
                </div>
                <div >
                    <div>
                        <div>
                        <p><FaMoneyBill /></p>
                        <p> Investimento médio por curso</p>
                        </div>
                        
                    </div>
                    <div >
                        <div >
                        <p><FaMoneyBill /></p>
                        <p>Investimento médio por aluno</p>
                        </div>
                        
                    </div>
                    </div>
            </div>
            <div>
            <div >
            </div>
            <div  ></div>
            </div>
            </div>
        </div>
    )
}

export default Transparencia