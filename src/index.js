import readline from 'readline';
import { agregarLibro, quitarLibro, mostrarPila, mostrarEstadisticas, reinicializarPila } from './libros.js';
import { librosIniciales, librosAdicionales } from './datoslibros.js';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const mostrarMenu = () => {
  console.log('\n=== Sistema de Gestión de Libros ===');
  console.log('1. Mostrar pila actual de libros');
  console.log('2. Agregar 10 libros adicionales');
  console.log('3. Quitar 5 libros de la pila');
  console.log('4. Mostrar estadísticas');
  console.log('5. Reinicializar con 20 libros');
  console.log('6. Salir');
  rl.question('Seleccione una opción: ', manejarOpcion);
};

const manejarOpcion = (opcion) => {
  switch (opcion) {
    case '1':
      mostrarPila();
      mostrarMenu();
      break;
    case '2':
      librosAdicionales.forEach(libro => agregarLibro(libro));
      mostrarMenu();
      break;
    case '3':
      for (let i = 0; i < 5; i++) quitarLibro();
      mostrarMenu();
      break;
    case '4':
      mostrarEstadisticas();
      mostrarMenu();
      break;
    case '5':
      reinicializarPila(librosIniciales);
      mostrarMenu();
      break;
    case '6':
      console.log('¡Hasta luego!');
      rl.close();
      break;
    default:
      console.log('Opción inválida, intenta de nuevo.');
      mostrarMenu();
  }
};

mostrarMenu();
