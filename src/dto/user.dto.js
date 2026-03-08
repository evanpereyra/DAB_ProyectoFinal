// DTO para exponer solo información no sensible del usuario
export const userToPublicDTO = (user) => {
  if (!user) return null;

  const plain =
    typeof user.toObject === 'function'
      ? user.toObject()
      : { ...user };

  return {
    id: plain._id,
    first_name: plain.first_name,
    last_name: plain.last_name,
    email: plain.email,
    age: plain.age,
    role: plain.role,
    cart: plain.cart
  };
};

