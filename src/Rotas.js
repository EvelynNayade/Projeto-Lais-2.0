import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import Navbar from "./componentes/layout_geral/Navbar";

import Inicio from "./componentes/Paginas/Inicio/Inicio";
import Sobre from "./componentes/Paginas/Sobre";
import Cursos from "./componentes/Paginas/Modulos/Cursos"
import Parceiros from "./componentes/Paginas/Parceiros";
import Transparencia from "./componentes/Paginas/Transparencia";
import Contato from "./componentes/Paginas/Contato";
import Entrar from "./componentes/Paginas/Entrar";
import Rodape from "./componentes/layout_geral/Rodape";
import LinksUteis from "./componentes/layout_geral/LinksUteis";
import Realizacao from "./componentes/layout_geral/Realizacao";
import CursoGenerico from "./componentes/CursoDefault/CursoGenerico";


function Rotas() {
  return (
    <Router>
      <Navbar/>
      <Routes>
        <Route exact path='/' element={<Inicio/>} />
        <Route  path='/sobre' element={<Sobre/>} /> 
        <Route  path='/cursos' element={<Cursos/>} /> 
        <Route  path='/parceiros' element={<Parceiros/>} /> 
        <Route  path='/transparencia' element={<Transparencia/>} /> 
        <Route  path='/contato' element={<Contato/>} /> 
        <Route  path='/entrar' element={<Entrar/>} />
        <Route  path='/curso/:id' element={<CursoGenerico/>} />
      </Routes>
      <Realizacao/>
      <LinksUteis/>
      <Rodape/>
   </Router>
  );
}

export default Rotas;
