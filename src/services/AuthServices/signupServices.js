import prisma from "../../config/db.js";

export const handleSignupServices = async (name, email, password) => {
  const user = await prisma.user.create({
    data: {
      name: name,
      email: email,
      password: password,
    },
    select: { id: true, email: true, name: true, createdAt: true },
  });
  return user;
};

export const userAlreadyExist = async (email) => {
  const existing = await prisma.user.findUnique({ where: { email } });

  return existing;
};
