export interface User {
  id: string;
  name: string;
  email: string;
  shopName: string;
  avatar?: string;
}

export const mockUser: User = {
  id: '1',
  name: 'John',
  email: 'john@gmail.com',
  shopName: 'My Store',
  avatar: undefined
};
