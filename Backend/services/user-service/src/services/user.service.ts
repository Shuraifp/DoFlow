import UserModel, { UserDocument } from '../models/user.model';
import { User } from '../interfaces/user.interface';

export class UserService {
  public async createUser(userData: User): Promise<UserDocument> {
    const newUser = new UserModel(userData);
    await newUser.save();
    return newUser;
  }

  public async findUserByEmail(email: string): Promise<UserDocument | null> {
    return UserModel.findOne({ email });
  }

  public async findUserById(id: string): Promise<UserDocument | null> {
    return UserModel.findById(id);
  }
}
