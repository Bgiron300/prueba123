export type MessageType = 'user' | 'system';

export interface ChatMessage {
  id: string;
  groupId: string;
  type: MessageType;
  content: string;
  senderId?: string;
  senderName?: string;
  senderAvatar?: string;
  timestamp: string;
  isPinned?: boolean;
}

export interface PlanGroup {
  id: string;
  planId: string;
  planTitle: string;
  planLocation: string;
  planDate: string;
  planTime: string;
  status: 'active' | 'closed';
  adminId: string;
  participants: {
    id: string;
    name: string;
    avatar: string;
  }[];
  createdAt: string;
  closedAt?: string;
}

export const CURRENT_USER_ID = 'user-1';

export const MOCK_PLAN_GROUPS: PlanGroup[] = [
  {
    id: 'group-1',
    planId: '1',
    planTitle: 'Concierto Sinfónica Nacional',
    planLocation: 'Teatro Nacional Sucre, Quito',
    planDate: '2025-02-15',
    planTime: '19:00',
    status: 'active',
    adminId: 'user-1',
    participants: [
      {
        id: 'user-1',
        name: 'Tú',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80',
      },
      {
        id: 'user-2',
        name: 'Ana Pérez',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
      },
      {
        id: 'user-3',
        name: 'Carlos Ruiz',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
      },
      {
        id: 'user-4',
        name: 'María López',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
      },
    ],
    createdAt: '2025-01-15T10:00:00Z',
  },
  {
    id: 'group-2',
    planId: '3',
    planTitle: 'Los mejores tacos de Quito 🌮',
    planLocation: 'La Mariscal, Quito',
    planDate: '2025-02-08',
    planTime: '18:00',
    status: 'active',
    adminId: 'user-1',
    participants: [
      {
        id: 'user-1',
        name: 'Tú',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80',
      },
      {
        id: 'user-5',
        name: 'Diego Mora',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
      },
      {
        id: 'user-6',
        name: 'Laura Gómez',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80',
      },
    ],
    createdAt: '2025-01-20T14:30:00Z',
  },
];

export const MOCK_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-1',
    groupId: 'group-1',
    type: 'system',
    content: 'Ana Pérez se unió al grupo',
    timestamp: '2025-01-15T10:05:00Z',
  },
  {
    id: 'msg-2',
    groupId: 'group-1',
    type: 'system',
    content: 'Carlos Ruiz se unió al grupo',
    timestamp: '2025-01-15T10:10:00Z',
  },
  {
    id: 'msg-3',
    groupId: 'group-1',
    type: 'user',
    content: '¡Hola a todos! Muy emocionado por este concierto 🎵',
    senderId: 'user-1',
    senderName: 'Tú',
    senderAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80',
    timestamp: '2025-01-15T10:15:00Z',
  },
  {
    id: 'msg-4',
    groupId: 'group-1',
    type: 'user',
    content: 'Yo también! Será increíble',
    senderId: 'user-2',
    senderName: 'Ana Pérez',
    senderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    timestamp: '2025-01-15T10:20:00Z',
  },
  {
    id: 'msg-5',
    groupId: 'group-1',
    type: 'system',
    content: 'María López se unió al grupo',
    timestamp: '2025-01-15T11:00:00Z',
  },
  {
    id: 'msg-6',
    groupId: 'group-1',
    type: 'user',
    content: 'Nos encontramos 30 minutos antes en la entrada principal',
    senderId: 'user-1',
    senderName: 'Tú',
    senderAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80',
    timestamp: '2025-01-16T09:00:00Z',
    isPinned: true,
  },
  {
    id: 'msg-7',
    groupId: 'group-1',
    type: 'user',
    content: 'Perfecto! 👍',
    senderId: 'user-3',
    senderName: 'Carlos Ruiz',
    senderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    timestamp: '2025-01-16T09:30:00Z',
  },
  {
    id: 'msg-8',
    groupId: 'group-1',
    type: 'user',
    content: 'Llevo mi cámara para fotos?',
    senderId: 'user-4',
    senderName: 'María López',
    senderAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    timestamp: '2025-01-16T10:00:00Z',
  },
  {
    id: 'msg-9',
    groupId: 'group-1',
    type: 'user',
    content: 'Sí! Pero sin flash dentro del teatro',
    senderId: 'user-2',
    senderName: 'Ana Pérez',
    senderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    timestamp: '2025-01-16T10:15:00Z',
  },
  {
    id: 'msg-10',
    groupId: 'group-2',
    type: 'system',
    content: 'Diego Mora se unió al grupo',
    timestamp: '2025-01-20T14:35:00Z',
  },
  {
    id: 'msg-11',
    groupId: 'group-2',
    type: 'system',
    content: 'Laura Gómez se unió al grupo',
    timestamp: '2025-01-20T14:40:00Z',
  },
  {
    id: 'msg-12',
    groupId: 'group-2',
    type: 'user',
    content: '¿Alguien es vegetariano? Para avisar en los lugares',
    senderId: 'user-1',
    senderName: 'Tú',
    senderAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80',
    timestamp: '2025-01-20T15:00:00Z',
  },
  {
    id: 'msg-13',
    groupId: 'group-2',
    type: 'user',
    content: 'Yo soy vegetariana! Gracias por preguntar 🌱',
    senderId: 'user-6',
    senderName: 'Laura Gómez',
    senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80',
    timestamp: '2025-01-20T15:10:00Z',
  },
  {
    id: 'msg-14',
    groupId: 'group-2',
    type: 'user',
    content: 'Ubicación del primer lugar: https://maps.google.com/?q=-0.1807,-78.4678',
    senderId: 'user-1',
    senderName: 'Tú',
    senderAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80',
    timestamp: '2025-01-21T10:00:00Z',
    isPinned: true,
  },
];
