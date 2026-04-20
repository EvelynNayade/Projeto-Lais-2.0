import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';

import Cabecalho from './Cabecalho';
import {BsFillCalendarCheckFill,  BsFillPeopleFill } from "react-icons/bs";
import { MdSchedule } from "react-icons/md";
import { FaStar, FaRegStar, FaStarHalfAlt } from "react-icons/fa";

import '../../style/componentes/Paginas/CursoGenerico.sass'

function CursoGenerico() {
    const {id} = useParams();
    const [curso, setCurso] = useState([]);
    const getCurso = async() => {
        try {
            const response = await axios.get( `http://localhost:3004/cursos/${id}`)
            const data = response.data
            setCurso(data)
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(()=> {
        getCurso()
    },[id])
    let duracao, creditos;
    if(curso.length!=0){const separado = curso.duracao.split('h')
    duracao = separado[0]
    creditos = curso.creditos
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
        estrelas.push(<FaStar key={estrelas.length}/>)
        for(let i = fullStar+1; i<5; i++){
        estrelas.push(<FaRegStar key={estrelas.length}/>)
        }   
    } else if(halfStarempty < star) {
        estrelas.push(<FaStarHalfAlt key={estrelas.length}/>)
        for(let i = fullStar+1; i<5; i++){
        estrelas.push(<FaRegStar key={estrelas.length}/>)
        }   
    }   else {
        for(let i = fullStar; i<5; i++){
            estrelas.push(<FaRegStar key={estrelas.length}/>)
            } 
    }

    return (<div id='curso'>
        {curso.length==0? <p>loading...</p>:(
            <>
            <Cabecalho capa={curso.capa} titulo={curso.titulo} parceiros={curso.parceiros}/>
            <div className='conteudo'>
                <h1>Informações Gerais do Curso</h1>
                <div className='dados'>
                    <MdSchedule/> <p>{duracao} horas</p>
                    <BsFillCalendarCheckFill/> <p>{curso.criado_em}</p>
                    <BsFillPeopleFill/> <p>{curso.matriculados.toLocaleString('pt-BR')}</p>
                    {estrelas} <p>{star.toLocaleString('pt-BR')} ({curso.numero_avaliacoes.toLocaleString('pt-BR')} avaliações)</p>
                </div>
                <div className='sobre'>
                    <h3> Sobre o Curso</h3>
                    <p>{curso.sobre}</p>
                    <h3>Objetivos</h3>
                    <p className='negrito'>Objetivo Geral</p>
                    <p>{curso.objetivo_geral}</p>
                    <p className='negrito'>Objetivos Específicos</p>
                    <p>{curso.objetivo_especifico}</p>
                    <h3>Recursos Educacionais</h3>
                    <p className='recursos'>Serão utilizados textos no formato de PDF, vídeos, ilustrações, infográficos, dentre outros recursos.</p>
                    <h3> Céditos</h3>
                </div>
                <div className='creditos'>
                    {creditos.map((credito)=> (<img src={credito.capa} key={credito.titulo}/>))}
                </div>
            </div>
            </>
        )}
    </div>);
}

export default CursoGenerico;