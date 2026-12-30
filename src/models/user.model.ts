// imports
import mongoose, {Schema,model} from "mongoose";

// create schema
const userSchema = new Schema({
  username: {
    type: mongoose.Schema.Types.String,
    required: true
  },
  email: {
    type: mongoose.Schema.Types.String,
    required: true,
    unique: true
  },
  password: {
    type: mongoose.Schema.Types.String,
    required: true,
  },
  isVerified: {
    type: mongoose.Schema.Types.Boolean,
    default: false
  },
  verificationToken: mongoose.Schema.Types.String,
  verificationTokenExpires: Date,
  resetPasswordToken: mongoose.Schema.Types.String,
  resetPasswordTokenExpires: mongoose.Schema.Types.String
});

// create model
const User = model("User", userSchema);

// export model
export default User;