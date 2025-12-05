import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { createError } from "../utils/errors.js";

export const register = async (req, res, next) => {
  try {
    const { nom, prenom, email, password, role } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) return next(createError(400, "Email déjà utilisé"));

    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(password, salt);

    const newUser = new User({
      nom,
      prenom,
      email,
      password: hash,
      role: role || "user",
    });

    await newUser.save();

    res.status(201).json({ message: "Utilisateur créé avec succès" });
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return next(createError(404, "Email ou mot de passe incorrect"));

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword)
      return next(createError(400, "Email ou mot de passe incorrect"));

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "3d" }
    );

    const { password: pw, ...data } = user._doc;

    res
      .cookie("token", token, {
        httpOnly: true,
        secure: false, 
        sameSite: "lax"
      })
      .status(200)
      .json({
        message: "Connexion réussie",
        user: data,
        token: token,
      });
  } catch (err) {
    next(err);
  }
};
