import { crearLibro } from './libros.js';

// 20 Libros iniciales
export const librosIniciales = [
  crearLibro('El Señor de los Anillos: La Comunidad del Anillo', 'J.R.R. Tolkien', 'fantasía', 'español', 49.90, 'tapa dura', '9788497340575', 'Una novela de alta fantasía...', 'nuevo', 'Estante 1', '1954-07-29', 'Minotauro', 423, '15x23 cm', '500g'),
  crearLibro('1984', 'George Orwell', 'ciencia ficción', 'español', 29.90, 'tapa blanda', '9788499890940', 'Distopía clásica...', 'nuevo', 'Estante 2', '1949-06-08', 'Secker & Warburg', 328, '13x20 cm', '400g'),
  crearLibro('Cien años de soledad', 'Gabriel García Márquez', 'ficción', 'español', 39.90, 'tapa blanda', '9780307474728', 'Realismo mágico...', 'nuevo', 'Estante 3', '1967-06-05', 'Sudamericana', 417, '15x22 cm', '450g'),
  crearLibro('Don Quijote de la Mancha', 'Miguel de Cervantes', 'clásico', 'español', 59.90, 'tapa dura', '9788491050224', 'Novela clásica de la literatura española...', 'nuevo', 'Estante 4', '1605-01-16', 'Francisco de Robles', 863, '16x24 cm', '900g'),
  crearLibro('Los miserables', 'Victor Hugo', 'clásico', 'español', 54.90, 'tapa dura', '9782253004455', 'Épica y drama...', 'nuevo', 'Estante 5', '1862-01-01', 'A. Lacroix', 1463, '17x25 cm', '1100g'),
  crearLibro('Harry Potter y la piedra filosofal', 'J.K. Rowling', 'fantasía', 'español', 38.50, 'tapa blanda', '9788498389901', 'Inicio de la saga de Harry Potter...', 'nuevo', 'Estante 6', '1997-06-26', 'Bloomsbury', 223, '14x21 cm', '350g'),
  crearLibro('El Hobbit', 'J.R.R. Tolkien', 'fantasía', 'español', 42.00, 'tapa blanda', '9780345339683', 'Precuela de El Señor de los Anillos...', 'nuevo', 'Estante 7', '1937-09-21', 'George Allen & Unwin', 310, '14x21 cm', '400g'),
  crearLibro('El nombre del viento', 'Patrick Rothfuss', 'fantasía', 'español', 45.00, 'tapa blanda', '9788466643886', 'Historia del mago Kvothe...', 'nuevo', 'Estante 8', '2007-03-27', 'DAW Books', 662, '15x23 cm', '700g'),
  crearLibro('Los juegos del hambre', 'Suzanne Collins', 'ciencia ficción', 'español', 36.90, 'ebook', '9780545315801', 'Distopía y supervivencia...', 'nuevo', 'Estante 9', '2008-09-14', 'Scholastic', 374, 'N/A', 'N/A'),
  crearLibro('Fahrenheit 451', 'Ray Bradbury', 'ciencia ficción', 'español', 25.00, 'tapa blanda', '9781451673319', 'Distopía sobre censura...', 'nuevo', 'Estante 10', '1953-10-19', 'Ballantine Books', 194, '14x22 cm', '300g'),
  crearLibro('El código Da Vinci', 'Dan Brown', 'misterio', 'español', 39.95, 'tapa blanda', '9780307474278', 'Thriller de misterio y acertijos...', 'nuevo', 'Estante 11', '2003-04-01', 'Doubleday', 489, '15x23 cm', '600g'),
  crearLibro('La sombra del viento', 'Carlos Ruiz Zafón', 'misterio', 'español', 42.50, 'tapa blanda', '9788408133018', 'Misterio y literatura...', 'nuevo', 'Estante 12', '2001-04-17', 'Planeta', 565, '15x22 cm', '650g'),
  crearLibro('El alquimista', 'Paulo Coelho', 'ficción', 'español', 28.00, 'tapa blanda', '9780061122415', 'Leyenda espiritual...', 'nuevo', 'Estante 13', '1988-05-01', 'HarperOne', 208, '14x21 cm', '350g'),
  crearLibro('El retrato de Dorian Gray', 'Oscar Wilde', 'ficción', 'español', 30.00, 'tapa blanda', '9780141439570', 'Novela gótica...', 'nuevo', 'Estante 14', '1890-06-20', 'Lippincott’s Monthly Magazine', 254, '13x20 cm', '320g'),
  crearLibro('Dune', 'Frank Herbert', 'ciencia ficción', 'español', 55.00, 'tapa dura', '9780441013593', 'Épica de ciencia ficción...', 'nuevo', 'Estante 15', '1965-08-01', 'Chilton Books', 412, '16x24 cm', '650g'),
  crearLibro('Neuromante', 'William Gibson', 'ciencia ficción', 'español', 40.00, 'tapa blanda', '9780441569595', 'Cyberpunk pionero...', 'nuevo', 'Estante 16', '1984-07-01', 'Ace Books', 271, '14x22 cm', '350g'),
  crearLibro('El perfume', 'Patrick Süskind', 'ficción', 'español', 25.00, 'tapa blanda', '9780142437478', 'Novela histórica y psicológica...', 'nuevo', 'Estante 17', '1985-10-01', 'Diogenes Verlag', 256, '13x20 cm', '320g'),
  crearLibro('El club de la lucha', 'Chuck Palahniuk', 'ficción', 'español', 30.00, 'tapa blanda', '9780393327342', 'Novela transgresora...', 'nuevo', 'Estante 18', '1996-08-27', 'W. W. Norton & Company', 208, '14x21 cm', '350g'),
  crearLibro('American Gods', 'Neil Gaiman', 'fantasía', 'español', 35.00, 'tapa blanda', '9780060558123', 'Mitología moderna...', 'nuevo', 'Estante 19', '2001-06-19', 'William Morrow', 465, '15x23 cm', '550g'),
  crearLibro('El libro de arena', 'Jorge Luis Borges', 'ficción', 'español', 20.00, 'tapa blanda', '9788420651595', 'Colección de cuentos...', 'nuevo', 'Estante 20', '1975-01-01', 'Emecé Editores', 132, '13x19 cm', '250g')
];

// 10 Libros adicionales
export const librosAdicionales = [
  crearLibro('Pedro Páramo', 'Juan Rulfo', 'ficción', 'español', 22.00, 'tapa blanda', '9786071136596', 'Realismo mágico mexicano...', 'nuevo', 'Estante 21', '1955-01-01', 'Editorial RM', 124, '14x21 cm', '260g'),
  crearLibro('Rayuela', 'Julio Cortázar', 'ficción', 'español', 27.00, 'tapa blanda', '9788475307604', 'Novela experimental...', 'nuevo', 'Estante 22', '1963-01-01', 'Editorial Sudamericana', 600, '15x22 cm', '580g'),
  crearLibro('La casa de los espíritus', 'Isabel Allende', 'ficción', 'español', 33.00, 'tapa blanda', '9780061124952', 'Saga familiar...', 'nuevo', 'Estante 23', '1982-01-01', 'Plaza & Janés', 433, '15x23 cm', '620g'),
  crearLibro('Los detectives salvajes', 'Roberto Bolaño', 'ficción', 'español', 40.00, 'tapa blanda', '9780307389983', 'Novela extensa...', 'nuevo', 'Estante 24', '1998-01-01', 'Anagrama', 600, '15x23 cm', '700g'),
  crearLibro('Dune', 'Frank Herbert', 'ciencia ficción', 'español', 55.00, 'tapa dura', '9780441013593', 'Épica de ciencia ficción...', 'nuevo', 'Estante 25', '1965-08-01', 'Chilton Books', 412, '16x24 cm', '650g'),
  crearLibro('Neuromante', 'William Gibson', 'ciencia ficción', 'español', 40.00, 'tapa blanda', '9780441569595', 'Cyberpunk pionero...', 'nuevo', 'Estante 26', '1984-07-01', 'Ace Books', 271, '14x22 cm', '350g'),
  crearLibro('El perfume', 'Patrick Süskind', 'ficción', 'español', 25.00, 'tapa blanda', '9780142437478', 'Novela histórica y psicológica...', 'nuevo', 'Estante 27', '1985-10-01', 'Diogenes Verlag', 256, '13x20 cm', '320g'),
  crearLibro('El club de la lucha', 'Chuck Palahniuk', 'ficción', 'español', 30.00, 'tapa blanda', '9780393327342', 'Novela transgresora...', 'nuevo', 'Estante 28', '1996-08-27', 'W. W. Norton & Company', 208, '14x21 cm', '350g'),
  crearLibro('American Gods', 'Neil Gaiman', 'fantasía', 'español', 35.00, 'tapa blanda', '9780060558123', 'Mitología moderna...', 'nuevo', 'Estante 29', '2001-06-19', 'William Morrow', 465, '15x23 cm', '550g'),
  crearLibro('El libro de arena', 'Jorge Luis Borges', 'ficción', 'español', 20.00, 'tapa blanda', '9788420651595', 'Colección de cuentos...', 'nuevo', 'Estante 30', '1975-01-01', 'Emecé Editores', 132, '13x19 cm', '250g'),
];
