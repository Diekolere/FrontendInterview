import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { users } from "@/lib/db";

export async function POST(req: Request) {
  const { email, password } = await req.json();

  //this checks if the fields are even filled before trying to look anything up
  if (!email || !password) {
    return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
  }

  //this looks for a user with this email in the simulated database
  const user = users.find((u) => u.email === email);
  if (!user) {
    return NextResponse.json({ error: "No account found with this email." }, { status: 401 });
  }

  //this compares the password entered against the hashed password stored, bcrypt handles the comparison since the hash can't be reversed
  const isValid = await bcrypt.compare(password, user.passwordHash);
  if (!isValid) {
    return NextResponse.json({ error: "Incorrect password. Please try again." }, { status: 401 });
  }

  //this creates the token that proves the user is logged in, it expires after 1 hour
  const token = jwt.sign(
    { userId: user.id, email: user.email, name: user.name },
    process.env.JWT_SECRET!,
    { expiresIn: "1h" }
  );

  //this sends the token back inside a cookie that JavaScript can't read, protects against theft
  const response = NextResponse.json({ message: "Logged in successfully." });
  response.cookies.set("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 60 * 60,
    path: "/",
  });

  return response;
}

//this route checks the email exists, checks the password matches the stored hash, and if both pass, signs a token and sends it back as a secure cookie