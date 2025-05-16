// Imágenes de productos
import negra01Frontal from './negra_01_frontal.PNG';
import negra01Espalda from './negra_01_espalda.PNG';
import negra02Frontal from './negra_02_frontal.PNG';
import negra02Espalda from './negra_02_espalda.PNG';
import negra03Frontal from './negra_03_frontal.PNG';
import negra03Espalda from './negra_03_espalda.PNG';
import negra03Adicional from './negra_03_adicional.jpg';
import negra04Frontal from './negra_04_frontal.PNG';
import negra04Espalda from './negra_04_espalda.PNG';
import poloBlanca01 from './polo_blanca_01.PNG';
import poloBlanca02 from './polo_blanca_02.PNG';
import poloNegra from './polo_negra.PNG';
import logoBlanco from './logo_blanco.jpg';

export const images = {
  // Camisas negras
  negra01: {
    frontal: negra01Frontal,
    espalda: negra01Espalda,
  },
  negra02: {
    frontal: negra02Frontal,
    espalda: negra02Espalda,
  },
  negra03: {
    frontal: negra03Frontal,
    espalda: negra03Espalda,
    adicional: negra03Adicional,
  },
  negra04: {
    frontal: negra04Frontal,
    espalda: negra04Espalda,
  },
  // Polos
  polo: {
    blanca01: poloBlanca01,
    blanca02: poloBlanca02,
    negra: poloNegra,
  },
  // Logo
  logo: {
    blanco: logoBlanco,
  }
};

export default images;