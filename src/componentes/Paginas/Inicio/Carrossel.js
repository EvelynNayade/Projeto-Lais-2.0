import Carousel from 'react-bootstrap/Carousel';
import 'bootstrap/dist/css/bootstrap.css';

import slide1 from '../../../img/slide1.png';

import "../../../style/componentes/Paginas/Carrossel.sass";


function Carrossel() {
  return (
    <div id='Carrossel'>
    <Carousel >
      <Carousel.Item interval={2000}> 
        <img
          className="d-block w-100"
          src={slide1}
          alt="First slide"
        />
        <Carousel.Caption className='item'>
          <h3>AVASUS</h3>
          <hr></hr>
          <p>Conhecimento aberto em saúde</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item interval={2000}>
        <img
          className="d-block w-100"
          src={slide1}
          alt="Second slide"
        />

        <Carousel.Caption>
          <h3>Título 2</h3>
          <p>Legenda 2</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item interval={2000} >
        <img
          className="d-block w-100"
          src={slide1}
          alt="Third slide"
        />

        <Carousel.Caption>
          <h3>Título 3</h3>
          <p>
            Legenda 3
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
    </div>
  );
}

export default Carrossel;