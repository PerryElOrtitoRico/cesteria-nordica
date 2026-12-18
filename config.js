// ✏️ EDITÁ SOLO ESTE ARCHIVO para cambiar el nombre, los textos, los productos, el WhatsApp y el Instagram.
// Las tres páginas de muestra leen todo de acá.

const TIENDA = {
  nombre: "Nudo Norte",                       // nombre del emprendimiento
  eslogan: "Cestería nórdica tejida a mano",
  descripcion: "Piezas de cordón de algodón para vestir tu mesa y ordenar tu casa. Cada una está tejida a mano, de a una, en los colores que elijas.",
  whatsapp: "",   // código de país + característica + número, sin "+", sin 15 y sin espacios. Ej. Argentina: "5492611234567"
  instagram: "",  // solo el usuario, sin @. Ej: "nudonorte". Si queda vacío, el botón de Instagram no aparece.
  envios: "Envíos a todo el país",
  demora: "Hechos a pedido: 5 a 10 días",
};

// Un bloque { ... } por producto. Para agregar uno, copiá un bloque entero (con la coma del final).
// precio: un número sin puntos (ej. 12500). Si ponés 0 aparece "Consultar precio".
// foto: subí la imagen a la carpeta "fotos" y poné acá su nombre, ej. "fotos/cesta-grande.jpg".
//       Si queda vacío se muestra un tejido de ejemplo en el color de "tono".
const PRODUCTOS = [
  { nombre: "Mantel individual redondo", categoria: "Mesa", precio: 0, medidas: "35 cm de diámetro", colores: "Crudo, arena, gris, terracota", descripcion: "El clásico para vestir la mesa todos los días.", foto: "", tono: "#e4d6c0" },
  { nombre: "Mantel individual ovalado", categoria: "Mesa", precio: 0, medidas: "45 × 32 cm", colores: "Crudo, arena, verde salvia", descripcion: "Más espacio para plato, cubiertos y vaso.", foto: "", tono: "#cdbb9c" },
  { nombre: "Posavasos (set x4)", categoria: "Mesa", precio: 0, medidas: "11 cm de diámetro", colores: "Combinables", descripcion: "Protegen la mesa y suman textura.", foto: "", tono: "#d9a688" },
  { nombre: "Panera con asas", categoria: "Mesa", precio: 0, medidas: "25 cm × 10 cm de alto", colores: "Crudo, arena", descripcion: "Para el pan, las facturas o la fruta.", foto: "", tono: "#e9dfcf" },
  { nombre: "Matero", categoria: "Mesa", precio: 0, medidas: "Para mate, termo y yerbera", colores: "A elección", descripcion: "Todo el equipo del mate junto y a mano.", foto: "", tono: "#b9a98c" },
  { nombre: "Cesta organizadora mediana", categoria: "Organización", precio: 0, medidas: "22 × 18 cm de alto", colores: "Crudo, gris, negro", descripcion: "Para el baño, el escritorio o el placard.", foto: "", tono: "#c9c2b6" },
  { nombre: "Cesto grande para mantas", categoria: "Organización", precio: 0, medidas: "40 × 40 cm de alto", colores: "Crudo con detalle en color", descripcion: "Mantas, almohadones o juguetes, a la vista y en orden.", foto: "", tono: "#ddd0bb" },
  { nombre: "Cubre maceta", categoria: "Deco", precio: 0, medidas: "Para macetas de 14 a 20 cm", colores: "Crudo, arena, terracota", descripcion: "Le da calidez a cualquier planta.", foto: "", tono: "#c98e6d" },
  { nombre: "Bandeja redonda", categoria: "Deco", precio: 0, medidas: "30 cm de diámetro", colores: "A elección", descripcion: "Para la mesa ratona, perfumes o velas.", foto: "", tono: "#a9b39a" },
];
