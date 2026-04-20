import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "../../../style/componentes/Paginas/Cursos.sass"
import CardMod from "./CardMod";
import axios from "axios";
import Paginacao from "../../layout_geral/Paginacao";



function Cursos () {
    const [offset, setOffset] = useState(1);
    const [filtro, setFiltro] = useState('')
    function Sifilis(){
        setFiltro('Síflis e outras ist')
        setOffset(1)
    }
    function Covid(){
        setFiltro('Covid 19')
        setOffset(1)
    }
    function Preceptoria(){
        setFiltro('Preceptoria')
        setOffset(1)
    }
    function Doencas(){
        setFiltro('Doenças raras')
        setOffset(1)
    }
    function Web(){
        setFiltro('WebPalestras')
        setOffset(1)
    }

    function Sistema(){
        setFiltro('Sistema prisional')
        setOffset(1)
    }
    function OPAS(){
        setFiltro('OPAS') 
        setOffset(1)
    }
    function Tudo(){
        setFiltro('') 
        setOffset(1)
    }
    let url1, url2

    url1 = `http://localhost:3004/cursos?cateroria=${filtro}&_page=${offset}&_limit=6`;
    url2 = `http://localhost:3004/cursos?cateroria=${filtro}`

    if(filtro==''){
        url1 = `http://localhost:3004/cursos?&_page=${offset}&_limit=6`
        url2 = `http://localhost:3004/cursos`
    }


    
    const [curso, setCurso] = useState([]);
    const getCursos = async() => {
        try {
            const response = await axios.get(url1)
            const data = response.data
            setCurso(data)
        } catch (error) {
            console.log(error)
        }
    }
    const [cursoTotal, setCursoTotal] = useState([]);
    const getCursosTotal = async() => {
        try {
            const response = await axios.get(url2)
            const data = response.data
            setCursoTotal(data)
        } catch (error) {
            console.log(error)
        }
    }
    const total = cursoTotal.length
    const exibindo = curso.length
    useEffect(()=> {
        getCursos()
        getCursosTotal()
    },[filtro,offset])

    return (
        <div id="Cursos">
            <div className="cabecalho">
                <ul>
                    <li>
                        <Link to="/">Início </Link>
                    </li>
                    <li>
                        /
                    </li>
                    <li>
                        <Link to="/cursos">Cursos </Link>
                    </li>
                    <li>
                        /
                    </li>
                    <li className="ativo">
                        Módulos
                    </li>
                </ul>
            </div>
            <h2>Módulos Educaionais</h2> 
            <div className="filtro">
            <ul>
                <li onClick={Tudo}>
                    Tudo
                    {filtro=='' &&
                        <hr/>
                    }
                </li>
                <li onClick={Covid}>
                    Covid-19
                    {filtro=='Covid 19' &&
                        <hr/>
                    }
                </li>
                <li onClick={Sifilis} >
                    Sífilis e outras Ist's
                    {filtro=='Síflis e outras ist' &&
                        <hr/>
                    }
                </li>
                <li onClick={Preceptoria}>
                    Preceptopia
                    {filtro=='Preceptoria' &&
                        <hr/>
                    }
                </li>
                <li onClick={Doencas}>
                    Doenças Raras
                    {filtro=='Doenças raras' &&
                        <hr/>
                    }
                </li>
                <li onClick={Web} > 
                    Web Palestras
                    {filtro=='WebPalestras' &&
                        <hr/>
                    }
                </li>
                <li onClick={Sistema}>
                    Sistema Prisional
                    {filtro=='Sistema prisional' &&
                        <hr/>
                    }
                </li>
                <li onClick={OPAS}>
                    OPAS
                    {filtro=='OPAS' &&
                        <hr/>
                    }
                </li>
            </ul>
            </div>
            <p className="exibindo">{exibindo} de {total} resultados</p>
            <div className="cardMod">
            {curso.length === 0 ? (<p>Loading...</p>): (
                curso.map((curso) => (
                    <div className="card" key={curso.id}>
                        <CardMod curso={curso}/>
                    </div>
            
                ))
            )}
            </div>
            <div className="paginas">
                <Paginacao limit={6} total={total} offset={offset} setOffset={setOffset}/>
            </div>
            </div>
      );
}

export default Cursos ;