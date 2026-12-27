import { Link, useNavigate } from 'react-router-dom';
import { Jumbotron } from '../../componentes/Jumbotron/Jumbotron';
import Jumbo_Registro from '../../assets/imagenes_jumbotron/jumbo_lince7.jpeg';
import { FormRegistroInicial } from '../../componentes/FormRegistro/FormRegistroInicial';

export const Registro = () => {
  const navigate = useNavigate();
  return (
    <div className='bg-color d-flex flex-column flex-grow-1'>
      <Link
        to='/'
        aria-label='Volver a la página de inicio'
        className='d-block text-decoration-none'
        style={{ cursor: 'pointer' }}
      >
        <Jumbotron
          imagenFondo={{
            backgroundImage: `url(${Jumbo_Registro})`,
            backgroundPosition: 'center 60%',
          }}
          subtitulo={'tan afilado, sumamente afilado...'}
          referencia={'registro'}
        />
      </Link>

      <div className='d-flex flex-grow-1 justify-content-center align-items-center text-center py-3'>
        <FormRegistroInicial />
      </div>
    </div>
  );
};
