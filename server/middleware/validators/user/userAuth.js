// middleware/userAuth.js
import jwt from "jsonwebtoken";

const userAuth = async (req, res, next) => {
  const { token } = req.cookies;

  if (!token) {
    return res.json({ success: false, message: "Not Authorized. Login again dont come again userAuth ." });
  }

  try {
    const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);

    if (tokenDecode.id) {
        req.body.userId = tokenDecode.id;
    }else{
        return res.json({ success: false, message: "Not Authorized. hurrasdcsdy Login again." });
    }

    next(); 
  } catch (error) {
    console.error("Auth Error:", error.message);
    return res.status(401).json({ success: false, message: "Unauthorized. Invalid token." });
  }
};

export default userAuth;
