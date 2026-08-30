import {NextResponse} from "next/server";
import bcrypt from "bcryptjs";
import {users} from "@/lib/db";

export async function POST(req: Request) {
    const {name, email, password} = await req.json();

    if (!name || !email || !password) {
    return NextResponse.json({ error: "All fields are required." }, { status: 400 });
  }
  const existing = users.find((u) => u.email === email);
  if (existing) {
    return NextResponse.json({ error: "Email already registered." }, { status: 409 });
  }
  //check if the email has already been registered
  const passwordHash = await bcrypt.hash(password, 10);
  const newUser = { id: crypto.randomUUID(), name, email, passwordHash };
  users.push(newUser);
  //this harshes the password and stores the user in the simulated database
  return NextResponse.json({ message: "Registered successfully." }, { status: 201 });
}

//this routes receives the user data from the frontend and checks if the email has already been registered, if not it hashes the password and stores the user in the simulated database