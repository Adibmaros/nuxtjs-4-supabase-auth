import { PrismaClient } from "@prisma/client";
import { serverSupabaseUser } from "#supabase/server";

const prisma = new PrismaClient();

export default defineEventHandler(async (event) => {
  const user = await serverSupabaseUser(event);

  if (!user) {
    throw createError({ statusCode: 401, message: "Unauthorized" });
  }

  const body = await readBody(event);
  const { name } = body;

  if (!name || typeof name !== "string") {
    throw createError({ statusCode: 400, message: "Nama harus diisi" });
  }

  // Update atau buat profile di database via Prisma
  const profile = await prisma.profile.upsert({
    where: { email: user.email! },
    update: { name },
    create: {
      email: user.email!,
      name,
    },
  });

  return profile;
});
