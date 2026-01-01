export type PlanType = 'official' | 'premium' | 'creator';

export interface Plan {
  id: string;
  title: string;
  type: PlanType;
  category: string;
  description: string;
  shortDescription: string;
  image: string;
  date: string;
  time: string;
  location: string;
  locationCoords?: { lat: number; lng: number };
  price: number;
  pricePerPerson?: number;
  hasTickets?: boolean;
  capacity?: number;
  creatorName?: string;
  creatorHandle?: string;
  creatorAvatar?: string;
  videoUrl?: string;
  tags: string[];
  whatToBring?: string[];
  estimatedDuration?: string;
}

export const MOCK_PLANS: Plan[] = [
  {
    id: '1',
    title: 'Concierto Sinfónica Nacional',
    type: 'official',
    category: 'Cultura',
    description: 'Disfruta de una velada única con la Orquesta Sinfónica Nacional interpretando obras maestras de compositores clásicos y contemporáneos.',
    shortDescription: 'Música clásica en el Teatro Nacional',
    image: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=800&q=80',
    date: '2025-02-15',
    time: '19:00',
    location: 'Teatro Nacional Sucre, Quito',
    locationCoords: { lat: -0.2186, lng: -78.5097 },
    price: 25,
    pricePerPerson: 25,
    hasTickets: true,
    capacity: 500,
    tags: ['Música', 'Cultura', 'Teatro', 'Clásica'],
    whatToBring: ['Ticket digital', 'Documento de identidad'],
    estimatedDuration: '2 horas',
  },
  {
    id: '2',
    title: 'Camping Volcán Antisana',
    type: 'premium',
    category: 'Aventura',
    description: 'Experiencia premium de camping en las faldas del volcán Antisana. Incluye guías especializados, equipo completo, alimentación y transporte desde Quito.',
    shortDescription: 'Aventura de 2 días en los Andes',
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80',
    date: '2025-02-20',
    time: '06:00',
    location: 'Reserva Ecológica Antisana',
    locationCoords: { lat: -0.4834, lng: -78.1417 },
    price: 180,
    pricePerPerson: 180,
    capacity: 12,
    tags: ['Camping', 'Naturaleza', 'Aventura', 'Montaña'],
    whatToBring: ['Ropa abrigada', 'Bloqueador solar', 'Botas de trekking', 'Mochila personal'],
    estimatedDuration: '2 días',
  },
  {
    id: '3',
    title: 'Los mejores tacos de Quito 🌮',
    type: 'creator',
    category: 'Comida',
    description: 'Ruta gastronómica por los 5 mejores lugares de tacos en Quito. ¡Descubre sabores auténticos y lugares escondidos que solo los locales conocen!',
    shortDescription: 'Tour de tacos por la ciudad',
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80',
    date: '2025-02-08',
    time: '18:00',
    location: 'Punto de encuentro: La Mariscal, Quito',
    locationCoords: { lat: -0.1807, lng: -78.4678 },
    price: 30,
    pricePerPerson: 30,
    creatorName: 'María Foodie',
    creatorHandle: '@mariafoodie',
    creatorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    videoUrl: 'https://www.tiktok.com/@example',
    tags: ['Comida', 'Gastronomía', 'Tour', 'Social'],
    whatToBring: ['Apetito', 'Efectivo para propinas'],
    estimatedDuration: '3 horas',
  },
  {
    id: '4',
    title: 'Festival de Arte Urbano',
    type: 'official',
    category: 'Arte',
    description: 'Festival gratuito de arte urbano con murales en vivo, talleres de graffiti y presentaciones de artistas locales e internacionales.',
    shortDescription: 'Arte en las calles del centro histórico',
    image: 'https://images.unsplash.com/photo-1535982330050-f1c2fb79ff78?w=800&q=80',
    date: '2025-02-22',
    time: '10:00',
    location: 'Centro Histórico de Quito',
    locationCoords: { lat: -0.2201, lng: -78.5123 },
    price: 0,
    tags: ['Arte', 'Cultura', 'Gratis', 'Urbano'],
    whatToBring: ['Ropa cómoda', 'Agua', 'Cámara'],
    estimatedDuration: 'Todo el día',
  },
  {
    id: '5',
    title: 'Kayak en Papallacta',
    type: 'premium',
    category: 'Aventura',
    description: 'Experiencia de kayak en las lagunas de Papallacta con instructores certificados. Termina con un relajante baño en aguas termales.',
    shortDescription: 'Kayak + Aguas termales',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80',
    date: '2025-02-17',
    time: '08:00',
    location: 'Termas de Papallacta',
    locationCoords: { lat: -0.3667, lng: -78.1500 },
    price: 95,
    pricePerPerson: 95,
    capacity: 10,
    tags: ['Kayak', 'Naturaleza', 'Relajación', 'Deportes'],
    whatToBring: ['Traje de baño', 'Toalla', 'Ropa de cambio', 'Protector solar'],
    estimatedDuration: '6 horas',
  },
  {
    id: '6',
    title: 'Ruta nocturna de fotografía',
    type: 'creator',
    category: 'Fotografía',
    description: 'Aprende fotografía nocturna mientras recorremos los lugares más fotogénicos de Quito. Tips profesionales y edición en vivo.',
    shortDescription: 'Aprende fotografía nocturna',
    image: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&q=80',
    date: '2025-02-12',
    time: '19:30',
    location: 'El Panecillo, Quito',
    locationCoords: { lat: -0.2349, lng: -78.5184 },
    price: 40,
    pricePerPerson: 40,
    creatorName: 'Carlos Lens',
    creatorHandle: '@carloslens',
    creatorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    videoUrl: 'https://www.tiktok.com/@example',
    tags: ['Fotografía', 'Nocturno', 'Aprendizaje', 'Arte'],
    whatToBring: ['Cámara o smartphone', 'Trípode (opcional)', 'Ropa abrigada'],
    estimatedDuration: '3 horas',
  },
];

export const CATEGORIES = ['Todos', 'Cultura', 'Aventura', 'Comida', 'Arte', 'Fotografía', 'Deportes'];
