const express = require("express");
const userRouter = require("./routes/user.routes.js");
const adminRouter = require("./routes/admin.routes.js");
const db = require("./db/index.js");
const { usersTable, user_session } = require("./db/schema.js");
const { eq } = require("drizzle-orm");
const jwt = require('jsonwebtoken');
const { authMiddleware } = require("./middleware/auth.middleware.js");
const PORT = process.env.PORT ?? 8080;

const app = express();

app.use(express.json());
app.use(authMiddleware);

/**
 * This function is middle ware to store the session id
 */
// app.use(async function (req, res, next) {// Moved this code to authmidleware file
//   try{
//   const bearerToken = req.headers["authorization"];
//   console.log('Inside middleware')
//   if (!bearerToken) {
//     return next();
//   }
//  // Header authorization jwt token starts with Bearer<TOKEN>
//   if(!bearerToken.startsWith('Bearer')) return res.status(404).json({error:'Auth token must starts with bearer'})

//   const token = bearerToken.split(' ')[1]  // remving the bearer from token for decoding 
//   const decode  = jwt.verify(token, process.env.JWT_SECRET);

//   // const [data] = await db
//   //   .select({
//   //     userId: user_session.userId,
//   //     sessionId: user_session.id,
//   //     id: usersTable.id,
//   //     name: usersTable.name,
//   //     email: usersTable.email
//   //   })
//   //   .from(user_session)
//   //   .rightJoin(usersTable, eq(usersTable.id, user_session.userId))
//   //   .where(table=> eq(table.sessionId, sessionId));

//     // if(!data) return next();
//     // req.user = token;
//     req.user = decode
//     next();
//     }
//     catch{
//       next();
//     }
// });

app.get("/", (req, res) => {
  return res.json({ status: "App is started and running" });
});
app.use("/user", userRouter);
app.use("/admin", adminRouter)

app.listen(PORT, () => {
  console.log(`App started on ${PORT}`);
});
