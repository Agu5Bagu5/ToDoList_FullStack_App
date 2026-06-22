import mongoose from "mongoose";

const DBConnect = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/to_do_list");
    console.log("db connected");
  } catch {
    (err) => console.log(err);
  }
};

export default DBConnect;
