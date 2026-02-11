import { PrismaClient } from "@prisma/client";
import { serverSupabaseUser } from "#supabase/server";

const prisma = new PrismaClient();

export default defineEventHandler(async (event) => {
  const user = await serverSupabaseUser(event);

  if (!user) {
    throw createError({ statusCode: 401, message: "Unauthorized" });
  }

  // Ambil data tambahan dari database via Prisma menggunakan ID dari Supabase
  const profile = await prisma.profile.findUnique({
    where: { email: user.email },
  });

  return profile;
});
