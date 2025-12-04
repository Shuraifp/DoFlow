import { Schema, model, Document } from 'mongoose';
import { User } from '../interfaces/user.interface';

export interface UserDocument extends User, Document {}

const userSchema = new Schema<UserDocument>({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  password_hash: {
    type: String,
    required: true,
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
  updated_at: {
    type: Date,
    default: Date.now,
  },
});

const UserModel = model<UserDocument>('User', userSchema);

export default UserModel;
