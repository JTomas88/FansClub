import { Link, useNavigate } from 'react-router-dom';
import { Jumbotron } from '../../componentes/Jumbotron/Jumbotron';
import Jumbo_InicioSesion from '../../assets/imagenes_jumbotron/jumbo_lince6.jpeg';
import { FormInicioSesion } from '../../componentes/FormInicioSesion/FormInicioSesion';

export const InicioSesion = () => {
  const navigate = useNavigate();

  return (
    <div className='bg-color mb-3'>
      <Link
        to='/'
        aria-label='Volver a la página de inicio'
        className='d-block text-decoration-none'
        style={{ cursor: 'pointer' }}
      >
        <Jumbotron
          imagenFondo={{
            backgroundImage: `url(${Jumbo_InicioSesion})`,
            backgroundPosition: 'center 1%',
          }}
          subtitulo={"más garra pa' hablar, más garra pa' caminar"}
          referencia={'inicioSesion'}
        ></Jumbotron>
      </Link>

      <div className='d-flex justify-content-center align-items-center text-center'>
        <FormInicioSesion />
      </div>

      <div className='text-center mt-5'>
        <button
          type='button'
          className='btn btn-outline-secondary botones'
          onClick={() => navigate('/')}
        >
          Ir al inicio
        </button>
      </div>
    </div>
  );
};
