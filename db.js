const mongoose = require("mongoose");

mongoose
  .connect(
    "mongodb+srv://joecansiofernandes_db_user:ZlxwmT2sllrKVZ2c@cluster0.kvtq3u7.mongodb.net/mini_social_media_db",
    {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    }
  )
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

module.exports = mongoose;
