export const waLink = (number, text = 'Halo, saya melihat portfolio Anda dan ingin berdiskusi.') =>
  number ? `https://wa.me/${number}?text=${encodeURIComponent(text)}` : ''
export const mailLink = (email) => (email ? `mailto:${email}` : '')
