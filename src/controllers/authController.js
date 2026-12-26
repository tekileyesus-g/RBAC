import bcrypt from "bcryptjs";
import User from "../models/userModel.js";

const register = async (req, res) => {
  try {
    const { username, password, role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({ username, password: hashedPassword, role });

    await newUser.save();

    res.status(201).json({
      message: `User registered successfully with username ${username}`,
    });
  } catch (error) {
    res.status(500).json({ message: "Error registering user", error });
  }
};

export { register };
