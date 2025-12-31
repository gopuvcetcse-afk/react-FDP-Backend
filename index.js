const express = require("express");
const mdb = require("mongoose");
const cors = require("cors");
const signup = require("./models/signupSchema");
const app = express();
app.use(express.json());
app.use(cors("options"));
mdb
  .connect("mongodb://localhost:27017/VCET_Gopu")
  .then(() => {
    console.log("MongoDB Connected Successfully");
  })
  .catch((err) => {
    console.log("MongoDB Connection UnSuccessful", err);
  });
app.get("/", (req, res) => {
  res.send("Welcome VCET to Backend server");
});
app.get("/json", (req, res) => {
  res.json({ Message: "VCET College", cluster: "computing" });
});
app.get("/static", (req, res) => {
  res.sendFile("D:\\ReactProject\\Backend\\contact.html");
});
app.post("/signup", (req, res) => {
  console.log(req.body);
  const { username, email, password } = req.body;
  console.log(username, email, password);
  const newuser = new signup({
    username: username,
    email: email,
    password: password,
  });
  newuser.save();
  res.json({ message: "Signup Successful", isSignup: true });
});
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  console.log(email, password);
  const existingUser = await signup.findOne({ email: email });
  if (existingUser) {
    if (existingUser.password === password) {
      res.json({ message: "Login Successful", isLogin: true });
    } else {
      res.json({ message: "Invalid Password", isLogin: false });
    }
  } else {
    res.json({ message: "user not found", isLogin: false });
  }
});

app.listen(5001, () => {
  console.log("Backend server started sucessfully");
});
