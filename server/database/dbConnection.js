import mongoose from "mongoose";

export const dbConnection = () => {
  mongoose
    .connect("mongodb+srv://kunalbhargav007:KunalBhargav@jobportal.x5a8dzy.mongodb.net/?retryWrites=true&w=majority&appName=jobportal", {
      dbName: "JOB_PORTAL",
    })
    .then(() => {
      console.log("Connected to database.");
    })
    .catch((err) => {
      console.log(`Some Error occured. ${err}`);
    });
};
