import React from 'react';
import './index.css';

const ComponenteUno = () => {
  return (
    <div className="componenteuno">
      <div className="tarjetas-container">
        <ComponenteTres />
        <ComponenteTres />
        <ComponenteTres />
      </div>
      <div className='titul'>
            <h2>COMPONENTE UNO</h2>
      </div>
    </div>
  );
};


export const ComponenteDos = () => {
    return (
        <div className="componentedos">
            <p>COMPONENTE DOS</p>
        </div>
    )
}

 export const ComponenteTres = () => {
    return (
            <div className="componentetres">
                <div className="titulo1">
                    <p>COMPONENTE TRES</p>
                </div>
                <div className='titulo'>
                    <h1>
                        Titulo
                    </h1>
                    </div>
                
            </div>
    )
}


export default ComponenteUno;