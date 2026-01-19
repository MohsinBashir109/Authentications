export const handleLoginServices = async (email) => {
  const user = await prisma.users.findFirst({
    where: {
      email,
      is_deleted: false,
    },
    select: {
      id: true,
      email: true,
      name: true,
      password: true,
    },
  });

  return user;
};
