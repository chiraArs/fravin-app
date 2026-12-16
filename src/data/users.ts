import type { User } from './types';

export const CURRENT_USER_ID = 'araz';

export const USERS: Record<string, User> = {
  araz: {
    id: 'araz',
    name: 'Araz Ahmad',
    handle: '@araz_cooks',
    avatarColor: 'brandPrimary',
    avatar: require('@/assets/images/avatars/araz.png'),
    avatarLarge: require('@/assets/images/avatars/araz-large.png'),
  },
  srosht: { id: 'srosht', name: 'Srosht', avatarColor: 'olive', avatar: require('@/assets/images/avatars/srosht.png') },
  layla: { id: 'layla', name: 'Layla', avatarColor: 'saffron' },
  hemn: { id: 'hemn', name: 'Hemn', avatarColor: 'olive' },
  lawand: { id: 'lawand', name: 'Lawand', avatarColor: 'brandPrimary' },
  aska: { id: 'aska', name: 'Aska', avatarColor: 'saffron' },
  hanaz: { id: 'hanaz', name: 'Hanaz Mziri', avatarColor: 'olive', avatar: require('@/assets/images/avatars/hanaz.png') },
};

export function getUser(id: string): User {
  return USERS[id] ?? { id, name: 'Unknown cook', avatarColor: 'olive' };
}
