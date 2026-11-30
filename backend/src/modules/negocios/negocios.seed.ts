// Negocios de ejemplo tomados del diseño en Figma (nombres, fotos, subcategorías y descripciones).
// Se cargan cuando la base no tiene negocios, o reemplazan a los ejemplos anteriores (source = 'precargado').
// Calificación en 0 y sin reseñas: solo se califican con opiniones reales.
// colonia null = "ubicación por confirmar" y sin horario (en el diseño dicen "Consultar horario").
export type NegocioEjemplo = { nombre: string; slug: string; categoria: string; subcategoria: string; descripcion: string | null; km: number; colonia: string | null };

// Horario por día: 0 = domingo … 6 = sábado; null = cerrado
type Horario = Record<number, [string, string] | null>;
type ServicioEjemplo = { nombre: string; descripcion?: string; precio: number; minutos: number; modalidad?: 'local' | 'domicilio' | 'ambos'; traslado?: number; indicaciones?: string };
// galeria = hay fotos del detalle en ejemplos/<slug>-1.jpg (portada), -2.jpg y -3.jpg
export type DetalleEjemplo = { acerca: string; horario: Horario; servicios: ServicioEjemplo[]; pagos: string[]; instruccionesPago: string; domicilio?: boolean; galeria?: boolean };

// Datos de las pantallas de detalle del diseño (servicios, precios, horario y formas de pago)
export const DETALLES_EJEMPLO: Record<string, DetalleEjemplo> = {
  'la-mesa-de-ana': {
    acerca: 'Una mesa para compartir recetas de temporada, tortillas recién hechas y sabores de siempre. Ven a comer sin prisa; el equipo te ayuda con alergias y opciones vegetarianas antes de ordenar.',
    horario: { 0: ['09:00', '18:00'], 1: null, 2: ['09:00', '22:00'], 3: ['09:00', '22:00'], 4: ['09:00', '22:00'], 5: ['09:00', '22:00'], 6: ['09:00', '22:00'] },
    servicios: [
      { nombre: 'Menú de la casa', descripcion: 'Entrada, plato fuerte y agua del día · por persona', precio: 260, minutos: 90 },
      { nombre: 'Enchiladas de mole', descripcion: 'Tres piezas, arroz y frijoles de la casa', precio: 185, minutos: 90 },
      { nombre: 'Desayuno mexicano', descripcion: 'Chilaquiles, café de olla y fruta · hasta las 13:00', precio: 195, minutos: 90 },
    ],
    pagos: ['efectivo', 'tarjeta', 'transferencia'],
    instruccionesPago: 'Paga tu consumo al finalizar. Tarjetas de débito y crédito; efectivo o transferencia. Confirma el método al ordenar.',
  },
  'clinica-del-valle': {
    acerca: 'Un espacio de escucha para tu consulta, revisión preventiva y seguimiento. La consulta incluye valoración general y orientación personalizada. Lleva tus estudios previos y una lista de medicamentos. No es un servicio de urgencias.',
    horario: { 0: null, 1: ['09:00', '19:00'], 2: ['09:00', '19:00'], 3: ['09:00', '19:00'], 4: ['09:00', '19:00'], 5: ['09:00', '19:00'], 6: ['09:00', '14:00'] },
    servicios: [
      { nombre: 'Consulta de medicina general', descripcion: 'Valoración y orientación', precio: 500, minutos: 30 },
      { nombre: 'Consulta de seguimiento', descripcion: 'Revisión de evolución y estudios', precio: 350, minutos: 20 },
      { nombre: 'Consulta general a domicilio', descripcion: 'Incluye traslado en un radio de 5 km', precio: 750, minutos: 30, modalidad: 'domicilio', indicaciones: 'La pertinencia de la visita a domicilio se valida antes de confirmar.' },
    ],
    pagos: ['efectivo', 'tarjeta', 'transferencia'],
    instruccionesPago: 'Pago al terminar la consulta. Efectivo, débito, crédito o transferencia. Solicita los datos de facturación al equipo.',
    domicilio: true,
  },
  'carpinteria-roble': {
    acerca: 'Del primer boceto al último acabado, un oficio que cuida los detalles de tu hogar. La visita sirve para tomar medidas, revisar la pieza y preparar una cotización por escrito. Ningún trabajo adicional se realiza sin tu autorización.',
    horario: { 0: null, 1: ['09:00', '18:00'], 2: ['09:00', '18:00'], 3: ['09:00', '18:00'], 4: ['09:00', '18:00'], 5: ['09:00', '18:00'], 6: ['09:00', '14:00'] },
    servicios: [
      { nombre: 'Visita de valoración y medidas', descripcion: 'Revisión en tu domicilio y cotización', precio: 300, minutos: 45, modalidad: 'domicilio', indicaciones: 'Traslado incluido hasta 5 km. Fuera del radio, el costo se acuerda antes de la visita.' },
      { nombre: 'Ajuste de puerta o bisagras', descripcion: 'Precio desde · mano de obra por pieza · materiales aparte', precio: 450, minutos: 60, modalidad: 'domicilio' },
      { nombre: 'Mueble a medida', descripcion: 'Precio desde · diseño y fabricación según medidas y madera', precio: 3500, minutos: 60, modalidad: 'domicilio' },
    ],
    pagos: ['efectivo', 'tarjeta', 'transferencia'],
    instruccionesPago: 'La visita se paga al finalizar. Para fabricación: 50% de anticipo solo después de aceptar la cotización y 50% al entregar. Se aceptan tarjetas.',
    domicilio: true,
    galeria: true,
  },
  'cafe-magnolia': {
    acerca: 'Granos mexicanos, métodos de extracción y pan del día en un espacio para hacer una pausa. Disfrútalo en nuestra barra o programa una entrega en el barrio. Puedes pedir leche vegetal y consultar los alérgenos antes de ordenar.',
    horario: { 0: ['09:00', '18:00'], 1: ['08:00', '20:00'], 2: ['08:00', '20:00'], 3: ['08:00', '20:00'], 4: ['08:00', '20:00'], 5: ['08:00', '20:00'], 6: ['09:00', '20:00'] },
    servicios: [
      { nombre: 'Combo latte + croissant', descripcion: 'Latte de 355 ml y croissant de mantequilla', precio: 129, minutos: 30, modalidad: 'ambos', traslado: 35 },
      { nombre: 'Café de filtro del día', descripcion: 'Origen mexicano · taza de 300 ml', precio: 65, minutos: 30, modalidad: 'ambos', traslado: 35 },
      { nombre: 'Tostada de aguacate', descripcion: 'Pan de masa madre, aguacate y semillas', precio: 115, minutos: 30, modalidad: 'ambos', traslado: 35 },
    ],
    pagos: ['efectivo', 'tarjeta', 'transferencia'],
    instruccionesPago: 'En local: efectivo, tarjeta o transferencia. En entrega: efectivo o transferencia acordada al aceptar el pedido. No se cobra desde esta solicitud.',
    domicilio: true,
    galeria: true,
  },
  'juan-mecanico': {
    acerca: 'Revisamos tu auto contigo y explicamos lo que necesita antes de intervenir. El diagnóstico incluye lectura de códigos y revisión visual; recibirás un presupuesto separado de mano de obra y refacciones para autorizar cada reparación.',
    horario: { 0: null, 1: ['09:00', '18:00'], 2: ['09:00', '18:00'], 3: ['09:00', '18:00'], 4: ['09:00', '18:00'], 5: ['09:00', '18:00'], 6: ['09:00', '14:00'] },
    servicios: [
      { nombre: 'Diagnóstico con escáner', descripcion: 'Lectura de códigos y revisión visual', precio: 450, minutos: 45, modalidad: 'ambos', traslado: 200, indicaciones: 'A domicilio: solo diagnóstico, hasta 3 km. Sin grúa ni asistencia de emergencia.' },
      { nombre: 'Afinación básica', descripcion: 'Precio desde · mano de obra · 2 h aprox. · refacciones aparte', precio: 900, minutos: 120 },
      { nombre: 'Cambio de aceite', descripcion: 'Mano de obra · aceite y filtro aparte', precio: 250, minutos: 45 },
    ],
    pagos: ['efectivo', 'tarjeta', 'transferencia'],
    instruccionesPago: 'Efectivo, tarjetas y transferencia al terminar. Las refacciones especiales pueden requerir anticipo tras aprobar el presupuesto. Solicita comprobante.',
    domicilio: true,
    galeria: true,
  },
  'tecno-solucion': {
    acerca: 'Dale una segunda vida a tu celular. Primero revisamos el equipo y te damos un presupuesto según marca, modelo y pieza disponible. Te explicamos el alcance de la reparación y la garantía por escrito antes de empezar. Respalda tus datos antes de traerlo.',
    horario: { 0: null, 1: ['10:00', '19:00'], 2: ['10:00', '19:00'], 3: ['10:00', '19:00'], 4: ['10:00', '19:00'], 5: ['10:00', '19:00'], 6: ['10:00', '16:00'] },
    servicios: [
      { nombre: 'Diagnóstico de celular', descripcion: 'Revisión de fallas y presupuesto', precio: 150, minutos: 30 },
      { nombre: 'Cambio de batería', descripcion: 'Precio desde · pieza y mano de obra según modelo', precio: 650, minutos: 60 },
      { nombre: 'Cambio de pantalla', descripcion: 'Precio desde · pieza y mano de obra según modelo', precio: 1200, minutos: 90 },
    ],
    pagos: ['efectivo', 'tarjeta', 'transferencia'],
    instruccionesPago: 'Efectivo, tarjetas y transferencia. Refacciones especiales: anticipo solo al aprobar el presupuesto. Pide tu folio de recepción y condiciones de garantía.',
    galeria: true,
  },
  'estetica-violeta': {
    acerca: 'Escuchamos tu idea y la adaptamos a tu cabello, tu rutina y tu ocasión. Conoce el salón o pide un peinado en casa. Para color, hacemos una valoración previa y acordamos el precio según largo, técnica y productos antes de comenzar.',
    horario: { 0: ['10:00', '15:00'], 1: null, 2: ['10:00', '20:00'], 3: ['10:00', '20:00'], 4: ['10:00', '20:00'], 5: ['10:00', '20:00'], 6: ['09:00', '19:00'] },
    servicios: [
      { nombre: 'Corte y acabado', descripcion: 'Asesoría, lavado y secado · en salón', precio: 350, minutos: 60 },
      { nombre: 'Peinado de ocasión', descripcion: 'Recogido o semirrecogido · sin lavado', precio: 650, minutos: 60, modalidad: 'ambos', traslado: 150, indicaciones: 'A domicilio hasta 3 km. Ten el cabello limpio y seco; se necesita un espacio con espejo y enchufe.' },
      { nombre: 'Color de raíz', descripcion: 'Precio desde · valoración previa · en salón', precio: 850, minutos: 120 },
    ],
    pagos: ['efectivo', 'tarjeta', 'transferencia'],
    instruccionesPago: 'En salón: efectivo, tarjetas y transferencia. A domicilio: efectivo o transferencia al finalizar. No pagues anticipos sin una cita aceptada.',
    domicilio: true,
    galeria: true,
  },
  'cine-avenida': {
    acerca: 'Una sala de barrio para disfrutar la pantalla grande, con proyección digital, sonido envolvente y dulcería. Consulta la cartelera de ejemplo, elige función y solicita tus lugares. Llega 20 minutos antes para recoger tus boletos en taquilla.',
    horario: { 0: ['12:00', '21:00'], 1: null, 2: ['13:00', '22:30'], 3: ['13:00', '22:30'], 4: ['13:00', '22:30'], 5: ['13:00', '22:30'], 6: ['12:00', '22:30'] },
    servicios: [
      { nombre: 'Un viaje extraordinario', descripcion: 'Aventura · A · doblada · 17:30 y 19:45 · por boleto', precio: 90, minutos: 105 },
      { nombre: 'Luces de la ciudad', descripcion: 'Drama · B · subtitulada · 18:00 y 20:15 · por boleto', precio: 90, minutos: 110 },
      { nombre: 'El bosque de los sueños', descripcion: 'Animación · AA · doblada · 14:00 y 16:00 · por boleto', precio: 75, minutos: 90 },
    ],
    pagos: ['efectivo', 'tarjeta', 'transferencia'],
    instruccionesPago: 'Efectivo o tarjeta en taquilla. Transferencia solo después de aceptar la solicitud. Confirma el límite para recoger y pagar los boletos.',
    galeria: true,
  },
};

export const NEGOCIOS_EJEMPLO: NegocioEjemplo[] = [
  { nombre: 'La Mesa de Ana', slug: 'la-mesa-de-ana', categoria: 'restaurantes', subcategoria: 'Mexicana', descripcion: 'Cocina de casa, ingredientes frescos y tradición mexicana.', km: 0.8, colonia: 'Centro' },
  { nombre: 'El Rincón de Mina', slug: 'el-rincon-de-mina', categoria: 'restaurantes', subcategoria: 'Internacional', descripcion: 'Sabores del mundo en un espacio para compartir.', km: 1.2, colonia: 'Guillermina' },
  { nombre: 'Tacos Don Luis', slug: 'tacos-don-luis', categoria: 'restaurantes', subcategoria: 'Taquerías', descripcion: 'Tacos al pastor, salsas de la casa y tortillas recién hechas.', km: 0.6, colonia: 'Los Ángeles' },
  { nombre: 'Pasta Bonita', slug: 'pasta-bonita', categoria: 'restaurantes', subcategoria: 'Italiana', descripcion: 'Pasta artesanal y recetas italianas preparadas al momento.', km: 1.8, colonia: 'Nueva Vizcaya' },
  { nombre: 'Mi ranchito', slug: 'mi-ranchito', categoria: 'restaurantes', subcategoria: 'Mexicana', descripcion: null, km: 1.4, colonia: 'Jardines de Durango' },

  { nombre: 'Clínica del Valle', slug: 'clinica-del-valle', categoria: 'salud', subcategoria: 'Medicina general', descripcion: 'Consulta general y atención cercana para toda la familia.', km: 1.1, colonia: 'Nueva Vizcaya' },
  { nombre: 'Dental Sonrisa', slug: 'dental-sonrisa', categoria: 'salud', subcategoria: 'Dental', descripcion: 'Limpieza, prevención y cuidado integral de tu sonrisa.', km: 0.9, colonia: 'Jardines de Durango' },
  { nombre: 'Óptica Visión', slug: 'optica-vision', categoria: 'salud', subcategoria: 'Ópticas', descripcion: 'Examen de la vista y armazones para cada estilo.', km: 1.4, colonia: 'Centro' },
  { nombre: 'FisioEquilibrio', slug: 'fisioequilibrio', categoria: 'salud', subcategoria: 'Fisioterapia', descripcion: 'Rehabilitación y movimiento con atención personalizada.', km: 1.6, colonia: 'Guillermina' },

  { nombre: 'Carpintería Roble', slug: 'carpinteria-roble', categoria: 'hogar', subcategoria: 'Carpintería', descripcion: 'Muebles a medida, reparaciones y acabados en madera.', km: 1.5, colonia: 'Jalisco' },
  { nombre: 'Plomería Flores', slug: 'plomeria-flores', categoria: 'hogar', subcategoria: 'Plomería', descripcion: 'Reparación de fugas e instalaciones con visita a domicilio.', km: 0.9, colonia: 'Jardines de Durango' },
  { nombre: 'Hogar Reluciente', slug: 'hogar-reluciente', categoria: 'hogar', subcategoria: 'Limpieza', descripcion: 'Limpieza profunda y mantenimiento de tus espacios.', km: 2.0, colonia: 'Nueva Vizcaya' },
  { nombre: 'Eléctrica Torres', slug: 'electrica-torres', categoria: 'hogar', subcategoria: 'Electricidad', descripcion: 'Instalaciones, mantenimiento y soluciones eléctricas.', km: 1.2, colonia: 'Los Ángeles' },
  { nombre: 'Don Pepe', slug: 'don-pepe', categoria: 'hogar', subcategoria: 'Carpintería', descripcion: null, km: 1.0, colonia: 'Centro' },
  { nombre: 'Sergio', slug: 'sergio', categoria: 'hogar', subcategoria: 'Electricidad', descripcion: null, km: 1.3, colonia: 'Jalisco' },

  { nombre: 'Café Magnolia', slug: 'cafe-magnolia', categoria: 'cafeterias', subcategoria: 'Especialidad', descripcion: 'Café de origen y un rincón tranquilo para tu día.', km: 0.5, colonia: 'Centro' },
  { nombre: 'Fika y Grano', slug: 'fika-y-grano', categoria: 'cafeterias', subcategoria: 'Panadería', descripcion: 'Pan recién horneado y café para acompañar cada antojo.', km: 0.8, colonia: 'Guillermina' },
  { nombre: 'La Esquina Café', slug: 'la-esquina-cafe', categoria: 'cafeterias', subcategoria: 'Clásicas', descripcion: 'Desayunos, café de olla y conversaciones sin prisa.', km: 1.0, colonia: 'Hipódromo' },
  { nombre: 'Origen Tostador', slug: 'origen-tostador', categoria: 'cafeterias', subcategoria: 'Tostadores', descripcion: 'Granos mexicanos, tueste local y métodos de extracción.', km: 1.3, colonia: 'Los Ángeles' },

  { nombre: 'Juan Mecánico', slug: 'juan-mecanico', categoria: 'automotriz', subcategoria: 'Mecánica', descripcion: 'Diagnóstico, afinación y mantenimiento para tu auto.', km: 1.2, colonia: 'Silvestre Dorador' },
  { nombre: 'Servicio del Sur', slug: 'servicio-del-sur', categoria: 'automotriz', subcategoria: 'Llantas', descripcion: 'Cambio de llantas, alineación y balanceo profesional.', km: 0.9, colonia: 'Jalisco' },
  { nombre: 'AutoSpa Brillo', slug: 'autospa-brillo', categoria: 'automotriz', subcategoria: 'Autolavado', descripcion: 'Lavado a detalle y cuidado de interiores y carrocería.', km: 1.5, colonia: 'Jardines de Durango' },
  { nombre: 'Taller Buenavista', slug: 'taller-buenavista', categoria: 'automotriz', subcategoria: 'Hojalatería', descripcion: 'Reparación de carrocería y pintura con atención al detalle.', km: 2.0, colonia: 'Benito Juárez' },

  { nombre: 'Tecno Solución', slug: 'tecno-solucion', categoria: 'tecnologia', subcategoria: 'Celulares', descripcion: 'Reparación de pantallas, baterías y diagnóstico de equipos.', km: 0.7, colonia: 'Centro' },
  { nombre: 'Compu Centro', slug: 'compu-centro', categoria: 'tecnologia', subcategoria: 'Computadoras', descripcion: 'Mantenimiento y reparación para que tu equipo siga contigo.', km: 1.1, colonia: 'Centro' },
  { nombre: 'Conecta Redes', slug: 'conecta-redes', categoria: 'tecnologia', subcategoria: 'Conectividad', descripcion: 'Instalación de redes y Wi-Fi para tu casa o negocio.', km: 1.4, colonia: 'Jardines de Durango' },
  { nombre: 'Digital Express', slug: 'digital-express', categoria: 'tecnologia', subcategoria: 'Soporte técnico', descripcion: 'Configuración, asesoría y ayuda con tus dispositivos.', km: 0.9, colonia: 'Nueva Vizcaya' },

  { nombre: 'Estética Violeta', slug: 'estetica-violeta', categoria: 'belleza', subcategoria: 'Salones', descripcion: 'Cortes, color y peinados que van contigo y tu estilo.', km: 0.8, colonia: 'Centro' },
  { nombre: 'Barbería Central', slug: 'barberia-central', categoria: 'belleza', subcategoria: 'Barberías', descripcion: 'Corte clásico, diseño de barba y atención personalizada.', km: 1.1, colonia: 'Guillermina' },
  { nombre: 'Alma Nails', slug: 'alma-nails', categoria: 'belleza', subcategoria: 'Uñas', descripcion: 'Manicure, pedicure y diseños para cada ocasión.', km: 0.6, colonia: 'Jardines de Durango' },
  { nombre: 'Aura Bienestar', slug: 'aura-bienestar', categoria: 'belleza', subcategoria: 'Spa', descripcion: 'Masajes y tratamientos para regalarte una pausa.', km: 1.5, colonia: 'Nueva Vizcaya' },
  { nombre: 'Brenda', slug: 'brenda', categoria: 'belleza', subcategoria: 'Salones', descripcion: null, km: 0.7, colonia: 'Hipódromo' },
  { nombre: 'Alejandra', slug: 'alejandra', categoria: 'belleza', subcategoria: 'Salones', descripcion: null, km: 1.2, colonia: 'Los Ángeles' },

  { nombre: 'Cine Avenida', slug: 'cine-avenida', categoria: 'entretenimiento', subcategoria: 'Cine', descripcion: 'Grandes historias y funciones para todos los gustos.', km: 1.8, colonia: 'Los Ángeles' },
  { nombre: 'Bolera Insurgentes', slug: 'bolera-insurgentes', categoria: 'entretenimiento', subcategoria: 'Boliche', descripcion: 'Una partida entre amigos y diversión para toda la familia.', km: 2.1, colonia: 'Nueva Vizcaya' },
  { nombre: 'El Rincón del Juego', slug: 'el-rincon-del-juego', categoria: 'entretenimiento', subcategoria: 'Juegos', descripcion: 'Juegos de mesa, retos y tardes para compartir.', km: 0.9, colonia: 'Guillermina' },
  { nombre: 'Escena Encendida', slug: 'escena-encendida', categoria: 'entretenimiento', subcategoria: 'Espectáculos', descripcion: 'Teatro y música en vivo en un espacio lleno de historias.', km: 1.6, colonia: 'Centro' },

  { nombre: 'NaVet', slug: 'navet', categoria: 'mascotas', subcategoria: 'Veterinarias', descripcion: 'Atención veterinaria para el bienestar de tu mascota.', km: 0.4, colonia: null },
  { nombre: 'Mundo animal', slug: 'mundo-animal', categoria: 'mascotas', subcategoria: 'Veterinarias de exóticos', descripcion: 'Cuidado especializado para mascotas exóticas.', km: 0.8, colonia: null },
  { nombre: 'Aura Bienestar', slug: 'aura-bienestar-mascotas', categoria: 'mascotas', subcategoria: 'Estética', descripcion: 'Servicios de estética y cuidado para tu mascota.', km: 1.2, colonia: null },
  { nombre: 'La vaquita', slug: 'la-vaquita', categoria: 'mascotas', subcategoria: 'Veterinarias', descripcion: 'Consulta veterinaria y orientación para sus cuidados.', km: 1.6, colonia: null },

  { nombre: 'Marcela López', slug: 'marcela-lopez', categoria: 'limpieza', subcategoria: 'Hogar y depas', descripcion: 'Limpieza para casas y departamentos.', km: 0.4, colonia: null },
  { nombre: 'CleanMex', slug: 'cleanmex', categoria: 'limpieza', subcategoria: 'Oficinas y locales', descripcion: 'Cuida la limpieza de tu oficina o local.', km: 0.8, colonia: null },
  { nombre: 'Oxaclean', slug: 'oxaclean', categoria: 'limpieza', subcategoria: 'Salas y alfombras', descripcion: 'Limpieza de tapicería, salas y alfombras.', km: 1.2, colonia: null },
  { nombre: 'Semav', slug: 'semav', categoria: 'limpieza', subcategoria: 'Línea blanca y cocina', descripcion: 'Limpieza de cocina y equipos del hogar.', km: 1.6, colonia: null },

  { nombre: 'Bigote rojo', slug: 'bigote-rojo', categoria: 'estetica', subcategoria: 'Barberías', descripcion: 'Corte y cuidado de barba a tu estilo.', km: 0.4, colonia: null },
  { nombre: 'Alma studio', slug: 'alma-studio', categoria: 'estetica', subcategoria: 'Cabello y color', descripcion: 'Servicios de cabello y color personalizados.', km: 0.8, colonia: null },
  { nombre: 'Aura studio', slug: 'aura-studio', categoria: 'estetica', subcategoria: 'Cabello y color', descripcion: 'Un espacio para renovar tu corte y color.', km: 1.2, colonia: null },
  { nombre: 'Doroteo', slug: 'doroteo', categoria: 'estetica', subcategoria: 'Barberías', descripcion: 'Barbería y cuidado personal cerca de ti.', km: 1.6, colonia: null },

  { nombre: 'Cuidado con el perro', slug: 'cuidado-con-el-perro', categoria: 'ropa', subcategoria: 'Mujer', descripcion: 'Prendas para expresar tu estilo cada día.', km: 0.4, colonia: null },
  { nombre: 'Mila Kids', slug: 'mila-kids', categoria: 'ropa', subcategoria: 'Infantil', descripcion: 'Ropa infantil para acompañar su crecimiento.', km: 0.8, colonia: null },
  { nombre: 'Sport and cool', slug: 'sport-and-cool', categoria: 'ropa', subcategoria: 'Deporte y fitness', descripcion: 'Ropa deportiva y prendas para entrenar.', km: 1.2, colonia: null },
  { nombre: 'Cuidado con el perro', slug: 'cuidado-con-el-perro-hombre', categoria: 'ropa', subcategoria: 'Hombre', descripcion: 'Encuentra prendas y básicos para hombre.', km: 1.6, colonia: null },
];

// Centro de Durango: de aquí salen las coordenadas de ejemplo
export const CENTRO = { lat: 24.0277, lng: -104.6532 };
