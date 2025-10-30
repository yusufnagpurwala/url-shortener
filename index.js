require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');
const cookieParser = require('cookie-parser')
const { connectMongoDB } = require('./connection');
const URL = require('./models/url');
const { checkForAuthentication, restrictTo } = require('./middlewares/auth')
const app = express();
const PORT = process.env.PORT;

const mongoUri = process.env.MONGO_URI;
const urlRouter = require('./routes/url')
const userRouter = require('./routes/user')

connectMongoDB(mongoUri)
.then(() => console.log("MongoDb Connected!"))
.catch((err) => console.error('❌ MongoDB connection error:', err))


app.set("view engine", "ejs")
app.set("views", path.resolve("./views"))

app.use(cors());
app.use(express.static(path.join(__dirname, 'frontend', 'dist')));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(checkForAuthentication)

app.use("/api/url", urlRouter)
app.use('/api/user', userRouter)

app.get(/.*/, (req, res) => {
  const indexPath = path.join(__dirname, 'frontend/dist', 'index.html');
  res.sendFile(indexPath, (err) => {
    if (err) {
      console.error('Error sending index.html:', err);
      res.status(500).send('Server error');
    }
  });
});

app.listen(PORT, () => console.log(`Listening on port: ${PORT}`))