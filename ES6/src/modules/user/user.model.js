import { Schema, model } from 'mongoose';
import { encryption, decryption } from '../encryption.security.js';
import { compareHash, generateHash } from '../hash.security.js';

// Enums
export const Roles = {
  user: "user",
  admin: "admin"
};
Object.freeze(Roles);

export const Gender = {
  male: "male",
  female: "female"
};
Object.freeze(Gender);

// User Schema
const schema = new Schema({
  name: {
    type: String,
    required: true,
    min: 2,
    max: 30
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true,
    min: 4,
    max: 20,
    set(value) {
      return generateHash(value);
    }
  },
  phone: {
    type: String,
 required:function(){
  return this.provider === provider.system? true:false
 },
 unique:true,
    get(value) {
      if (value) {
              return decryption(value);

      }else{
        return value;
      }
    },
    set(value) {
     if (value) {
              return encryption(value);

      }else{
        return value;
      }    }
  },
  gender: {
    type: String,
    enum: Object.values(Gender)
  },
  role: {
    type: String,
    default: Roles.user,
    enum: Object.values(Roles)
  },
  confirmed: {
    type: Boolean,
    default: false
  },
  emailOtp: {
    otp: String,
    expiredIn: Date
  },
  passwordOtp: {
    otp: String,
    expiredIn: Date
  },
  emailOtp:otp,
  passwordOtp:otp,
  newEmailOtp:otp,
  newEmail:String,
  
  changedCredentialsAt: Date,
  provider: {
    type: String,
    enum: ["system"]
  }
}, {
  timestamps: true,
  toJSON: { getters: true }
});

// Create and export User model
const userModel = model('users', schema);
export default userModel;