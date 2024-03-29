import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import auth from "@/schemas/auth-account.schemas";
import { connectDB } from "@/lib/mongodb";
import { v4 as v4id } from "uuid";

export async function POST(request: Request) {
  try {
    await connectDB();
    const { email, password, name } = await request.json();
    const userFound = await auth.findOne({ email });

    if (userFound) {
      return NextResponse.json({
        message: "Email already exists",
        status: 409,
      });
    }

    if (!password || password.length < 6) {
      return NextResponse.json({
        message: "Password must be at least 6 characters",
        status: 409,
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const generated_id = v4id();

    const user = new auth({
      id: generated_id,
      password: hashedPassword,
      email,
      name,
    });
    await user.save();

    return NextResponse.json({
      message: "Account created successfully",
      status: 204,
    });
  } catch (error) {
    if (error instanceof Error) {
      return NextResponse.json({ message: error.message }, { status: 200 });
    }
  }
}
