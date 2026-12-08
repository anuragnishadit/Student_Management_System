require("dotenv").config();
const cors = require("cors");
const multer = require("multer");
const express = require("express");
const mongoose = require("mongoose");
const Signup = require("./models/Signup");


const app = express();
// cors middleware
app.use(cors());
app.use(express.json());

// database connection

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("DB error:", err));


const storage = multer.diskStorage({
  destination:(req,file,cb)=>cb(null,"uploads/"),
  filename:(req,file,cb)=>cb(null,Date.now()+"-"+file.originalname)
});
const upload = multer({ storage });

// CREATE - new user save 


app.post("/signup", upload.single("image"), async (req, res) => {
  try {
    const signup = await Signup.create({
      ...req.body,
      image: req.file ? req.file.path : "",
    });
    res.status(201).json(signup);


  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});



// login Api


app.use(express.json());

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const signup = await Signup.findOne({ email });

    if (!signup) {
      return res.status(404).json({
        message: "User Not Found",
      });
    }

    // Plain-text comparison only for your current practice setup.
    // For production, use bcrypt password hashing.
    if (signup.password !== password) {
      return res.status(401).json({
        message: "Invalid Email or Password",
      });
    }

    return res.status(200).json({
      message: "Login Success",
      signup: {
        id: signup._id,
        name: signup.name,
        email: signup.email,
        phone: signup.phone,
      },
    });
  } catch (err) {
    return res.status(500).json({
      message: "Server Error",
    });
  }
});




app.listen(process.env.PORT, () => {
  console.log(`Server running on port 
${process.env.PORT}`);
});

