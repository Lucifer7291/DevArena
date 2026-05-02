import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

dotenv.config();

const users = [
  {
    name: "ShadowCoder",
    email: "shadow@devarena.com",
    password: "123456",
    xp: 18920,
    coins: 1200,
    level: 19,
  },
  {
    name: "ByteNinja",
    email: "byte@devarena.com",
    password: "123456",
    xp: 16440,
    coins: 980,
    level: 17,
  },
  {
    name: "CodeWolf",
    email: "wolf@devarena.com",
    password: "123456",
    xp: 14870,
    coins: 820,
    level: 15,
  },
  {
    name: "BugHunter",
    email: "bug@devarena.com",
    password: "123456",
    xp: 12300,
    coins: 700,
    level: 13,
  },
  {
    name: "SyntaxLord",
    email: "syntax@devarena.com",
    password: "123456",
    xp: 11780,
    coins: 640,
    level: 12,
  },
];

const seedUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected");

    await User.deleteMany({});
    console.log("🗑️ Old users deleted");

    const hashedUsers = await Promise.all(
      users.map(async (user) => ({
        ...user,
        password: await bcrypt.hash(user.password, 10),
      }))
    );

    await User.insertMany(hashedUsers);

    console.log("✅ Seed users inserted");
    process.exit();
  } catch (error) {
    console.error("❌ Seed error:", error.message);
    process.exit(1);
  }
};

seedUsers();