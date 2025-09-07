const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));

const adminRouter = require('./routes/admin');
const shopRouter = require('./routes/shop');

console.log('adminRouter:', adminRouter);
console.log('shopRouter:', shopRouter);

app.use("/admin", adminRouter);
app.use(shopRouter);

app.use((req, res) => {
  res.status(404).send("<h2>Page not Found.</h2>");
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
