import mongoose, { Document, Schema } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  image: string;
  instagram: string;
  facebook: string;
  linkedIn: string;
  bio: string;
}

const userSchema: Schema<IUser> = new Schema(
  {
    name: {
      type: String,
      require: true,
    },
    email: {
      type: String,
      require: true,
      unique: true,
    },
    image: {
      type: String,
      require: true,
    },
    instagram: String,
    facebook: String,
    linkedIn: String,
    bio: String,
  },
  { timestamps: true }
);

const User_Schme = mongoose.model<IUser>("User_Schema", userSchema);
export default User_Schme;
