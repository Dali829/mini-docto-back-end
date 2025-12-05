import User from "../models/User.js";
import Crenau from "../models/crenau.js";

export const getAllProsWithCrenaux = async (req, res, next) => {
  try {
    const pros = await User.find({ role: "pro" }).lean();

    const result = await Promise.all(
      pros.map(async (pro) => {
        const crenaux = await Crenau.find({ proId: pro._id }).lean();
        return {
          ...pro,
          crenaux, 
        };
      })
    );

    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};
