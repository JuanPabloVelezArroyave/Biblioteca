import fs from 'fs';

const archivoLibros = 'libros.json';

// Guardar libros en archivo JSON
export const guardarLibros = (libros) => {
  try {
    fs.writeFileSync(archivoLibros, JSON.stringify(libros, null, 2));
    console.log('💾 Datos guardados correctamente');
  } catch (error) {
    console.error('❌ Error al guardar:', error.message);
  }
};

// Cargar libros desde archivo JSON
export const cargarLibros = () => {
  try {
    if (fs.existsSync(archivoLibros)) {
      const datos = fs.readFileSync(archivoLibros, 'utf-8');
      return JSON.parse(datos);
    }
    return [];
  } catch (error) {
    console.error('❌ Error al cargar:', error.message);
    return [];
  }
};
