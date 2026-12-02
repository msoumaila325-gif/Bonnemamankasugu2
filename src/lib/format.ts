export const fcfa = (n: number) =>
  `${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} FCFA`;

export const stars = (rating: number) => {
  const n = Math.round(rating);
  return '★'.repeat(n) + '☆'.repeat(5 - n);
};

export const rating = (r: number) => String(r).replace('.', ',');

export const normalize = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
