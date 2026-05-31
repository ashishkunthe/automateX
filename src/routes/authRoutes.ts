import { Router } from "express";
import { loginTypes, registerTypes } from "../types/authTypes";
import { User } from "../models/userModel";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const route = Router();

route.post("/auth/register", async (req, res) => {
  const inputs = registerTypes.safeParse(req.body);

  if (!inputs.success) {
    res.status(400).json({
      message: "Invalid inputs",
      error: inputs.error.issues,
    });
    return;
  }

  try {
    const { email, password, username } = inputs.data;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      email,
      password: hashedPassword,
      username,
    });

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET as string
    );

    res.json({
      message: "user registration completed",
      token: token,
    });
  } catch (error) {
    console.log("Error in registration", error);
    res.status(500).json({
      message: "Error in registration , Pls try again",
    });
  }
});

route.post("/auth/login", async (req, res) => {
  const inputs = loginTypes.safeParse(req.body);

  if (!inputs.success) {
    res.status(400).json({
      message: "Invalid inputs",
    });
    return;
  }

  try {
    const { email, password } = inputs.data;
    const findUser = await User.findOne({ email });

    if (!findUser) {
      res.status(404).json({
        message: "user not registered",
      });
      return;
    }

    const decode = await bcrypt.compare(password, findUser.password);

    if (!decode) {
      res.status(401).json({
        message: "Invalid password",
      });
      return;
    }

    const token = jwt.sign(
      { userId: findUser._id },
      process.env.JWT_SECRET as string
    );

    res.json({
      message: "login successful",
      token: token,
    });
  } catch (error) {
    console.log("Error in login", error);
    res.status(500).json({
      message: "Error in login try again",
    });
  }
});

export default route;
