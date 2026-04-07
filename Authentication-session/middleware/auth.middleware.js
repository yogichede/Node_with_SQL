const jwt = require("jsonwebtoken");

const authMiddleware = async function (req, res, next) {
  console.log('Inside middleware123')
  try {
    const bearerToken = req.headers["authorization"];
    if (!bearerToken) {
      return next();
    }
    // Header authorization jwt token starts with Bearer<TOKEN>
    if (!bearerToken.startsWith("Bearer"))
      return res
        .status(404)
        .json({ error: "Auth token must starts with bearer" });

    const token = bearerToken.split(" ")[1]; // remving the bearer from token for decoding
    const decode = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decode;
    next();
  } catch (error) {
    next();
  }
};


const ensureAuthenticated = async function (req, res, next) {
  if (!req.user) {
    return res.status(401).json({ error: 'You must be authenticated' });
  }

  next();
};


const restrictToRole  = function (role) {
  return function(req, res, next) {
      if(req.user.role !== role){
          return res.status(401).json({error:'You must be authenticated to access this'});
      }
      return next();
  }

}



module.exports = {
    authMiddleware,
    ensureAuthenticated,
    restrictToRole
}