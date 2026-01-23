import prisma from "../../config/db.js";

export const alreadyLoggedIn = async (req, res) => {
  const userId = req?.user?.userId;
  console.log("User ID:", userId);

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, name: true, email: true, createdAt: true },
  });

  return res.json({ success: true, user });
};
