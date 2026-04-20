import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react';
import axios from 'axios';

import Paginacao from '../layout_geral/Paginacao';

import '../../style/componentes/Paginas/Parceiros.sass';

function Parceiros() {
  const [offset, setOffset] = useState(1);
  const [Parceiro, setParceiro] = useState([]);

  let url2, url1
  url1 = `http://localhost:3004/parceiros?_page=${offset}&_limit=6`
  url2 = `http://localhost:3004/parceiros`
  console.log(url1)
  const getParceiros = async() => {
      try {
          const response = await axios.get(url1)
          const data = response.data
          setParceiro(data)
      } catch (error) {
          console.log(error)
      }
  }
    const [ParceiroTotal, setParceiroTotal] = useState([]);
    const getParceirosTotal = async() => {
        try {
            const response = await axios.get(url2)
            const data = response.data
            setParceiroTotal(data)
        } catch (error) {
            console.log(error)
        }
    }
    const total = ParceiroTotal.length
    const exibindo = Parceiro.length

    useEffect(()=> {
        getParceiros()
        getParceirosTotal()
    },[offset])

    return (
      <div id="parceiros">
        <div className='cabecalho'>
          <ul>
            <li>
                <Link to="/">Início </Link>
            </li>
            <li>
                /
            </li>
            <li className="ativo">
                Parceiros
            </li>
        </ul>
          </div>
        <div className='titulo'>
          <h1>Nossos Parceiros</h1>
        </div> 
        <p className="exibindo">{exibindo} de {total} resultados</p>

        <div className="cards">
            {Parceiro.length === 0 ? (<p>Loading...</p>): (
                Parceiro.map((parceiro) => (
                    <div className='Card' key={parceiro.id}>
                      <div className='imagem'> <img src={parceiro.capa} alt={parceiro.titulo}/></div>
                      <hr/>
                      <h3>{parceiro.titulo}</h3>
                    </div>
                ))
            )}
        </div>
        <div className="paginas">
                <Paginacao limit={6} total={total} offset={offset} setOffset={setOffset}/>
            </div>
      </div>
    )
  }
  
  export default Parceiros