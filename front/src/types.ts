export type Page = 'home' | 'about' | 'adoption' | 'store' | 'customer';

export interface Gecko {
  name: string;
  morph: string;
  price: number;
  img: string;
  status?: 'available' | 'on-hold';
}
