import type { Request, Response } from "express";
import bcrypt from "bcryptjs";
import { Prisma } from "../generated/prisma/client";
import { prisma } from "../lib/prisma";
import { registerSchema } from "../schemas/auth";
import { HttpError } from "../utils/httpError";

// Higher = slower to crack, but also slower for us. 12 is a good everyday value.
const BCRYPT_ROUNDS = 12;

// POST /api/auth/register   body: { name, email, password }
export async function register(req: Request, res: Response) {
  const { name, email, password } = registerSchema.parse(req.body);

  // Scramble the password. Each hash has its own random "salt" inside, so two users
  // with the same password still get different hashes.
  const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);

  try {
    const user = await prisma.user.create({
      data: { name, email, passwordHash },
      // select = the ONLY fields we send back. The hash is never in this list.
      select: { id: true, name: true, email: true, role: true },
    });
    res.status(201).json({ user });
  } catch (err) {
    // P2002 = "unique constraint failed", here: this email already exists.
    // We let the database decide, so two people registering at the same moment cannot both win.
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      throw new HttpError(409, "An account with this email already exists");
    }
    throw err;
  }
}
