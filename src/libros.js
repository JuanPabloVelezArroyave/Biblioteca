import { guardarLibros, cargarLibros } from './almacenamiento.js';

let pilaLibros = cargarLibros(); // Cargar al iniciar

// Función para crear libro
export const crearLibro = (titulo, autor, genero, idioma, precio, formato, isbn, descripcion, estado, ubicacion, fecha_publicacion, editorial, paginas, dimensiones, peso) => {
  return {
    titulo,
    autor,
    genero,
    idioma,
    precio,
    formato,
    isbn,
    descripcion,
    estado,
    ubicacion,
    fecha_publicacion,
    editorial,
    paginas,
    dimensiones,
    peso,
    fecha_agregado: new Date().toISOString()
  };
};



// Resetear la pila o manipularla apropiadamente
export const reinicializarPila = (nuevosLibros) => {
  pilaLibros = []; // limpiar
  nuevosLibros.forEach(libro => pilaLibros.push(libro));
  guardarLibros(pilaLibros);
};


// Agregar libro a la pila
export const agregarLibro = (libro) => {
  pilaLibros.push(libro);
  guardarLibros(pilaLibros);
  console.log(`✅ Libro "${libro.titulo}" agregado a la pila`);
};

// Quitar último libro (LIFO)
export const quitarLibro = () => {
  if (pilaLibros.length === 0) {
    console.log('⚠️ La pila está vacía, no hay libros para quitar');
    return null;
  }
  const libroQuitado = pilaLibros.pop();
  guardarLibros(pilaLibros);
  console.log(`➖ Libro "${libroQuitado.titulo}" removido de la pila`);
  return libroQuitado;
};

// Mostrar pila actual con detalle resumido
export const mostrarPila = () => {
  if (pilaLibros.length === 0) {
    console.log('📚 La pila está vacía');
    return;
  }
  console.log('📚 Libros actuales en la pila:');
  pilaLibros.forEach((libro, i) => {
    console.log(`${i + 1}. ${libro.titulo} de ${libro.autor} | Género: ${libro.genero} | Precio: $${libro.precio.toFixed(2)}`);
  });
};

// Mostrar estadísticas básicas
export const mostrarEstadisticas = () => {
  const total = pilaLibros.length;
  const precioTotal = pilaLibros.reduce((acum, libro) => acum + libro.precio, 0);
  const precioPromedio = total === 0 ? 0 : precioTotal / total;
  const distribucionGenero = {};

  pilaLibros.forEach(libro => {
    distribucionGenero[libro.genero] = (distribucionGenero[libro.genero] || 0) + 1;
  });

  console.log(`📊 Estadísticas de la colección:`);
  console.log(`- Total de libros: ${total}`);
  console.log(`- Precio total: $${precioTotal.toFixed(2)}`);
  console.log(`- Precio promedio: $${precioPromedio.toFixed(2)}`);
  console.log('- Distribución por género:');
  for (const genero in distribucionGenero) {
    console.log(`  • ${genero}: ${distribucionGenero[genero]} libros`);
  }
};
