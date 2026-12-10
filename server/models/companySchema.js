import mongoose from "mongoose";

const companySchema = new mongoose.Schema({
  name: String,
  logo: String,
  location: String,

  createdJobs: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "jobs",
    },
  ],
});

export const companyModel = mongoose.model(
  "companies",
  companySchema
);