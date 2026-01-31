import mongoose from "mongoose";

export const ConnectDB = async (uri) => {
  try {
    await mongoose.connect(uri);
    console.log("Connected to DB");
  } catch (error) {
    console.log("Error While Connecting to DB", error);
  }
};
