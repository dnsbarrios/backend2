export const userDTO = (u) => ({
  id: u._id?.toString?.() ?? u._id,
  first_name: u.first_name,
  last_name: u.last_name,
  email: u.email,
  age: u.age,
  role: u.role,
  cart: u.cart ?? null,
});