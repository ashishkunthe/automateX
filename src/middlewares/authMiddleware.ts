import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

interface requestExtended extends Request {
  userId: string;
}

export function authMiddleware(
  req: requestExtended,
  res: Response,
  next: NextFunction
) {
  const token = req.headers.authorization;

  try {
    if (!token) {
      res.status(404).json({
        message: "token not found",
      });
      return;
    }

    const decode = jwt.verify(token, process.env.JWT_SECRET as string) as {
      userId: string;
    };

    if (!decode) {
      res.status(401).json({
        message: "the invalid token login again",
      });
      return;
    }

    req.userId = decode.userId;
    next();
  } catch (error) {
    console.log("error in middleware", error);
    res.status(500).json({ message: "internal server error" });
  }
}
