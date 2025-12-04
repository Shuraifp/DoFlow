import { Request, Response } from 'express';
import { UserService } from '../services/user.service';
// We will add a utility for password hashing later
// import { hashPassword } from '../utils/auth.utils'; 

export class UserController {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  public registerUser = async (req: Request, res: Response): Promise<Response> => {
    try {
      const { username, email, password } = req.body;

      // Basic validation
      if (!username || !email || !password) {
        return res.status(400).json({ message: 'Please provide username, email, and password' });
      }

      // Check if user already exists
      const existingUser = await this.userService.findUserByEmail(email);
      if (existingUser) {
        return res.status(409).json({ message: 'User with that email already exists' });
      }

      // Hash password (will implement later)
      const password_hash = password; // Placeholder
      // const password_hash = await hashPassword(password);

      const newUser = await this.userService.createUser({ username, email, password_hash });

      // In a real microservice setup, you might send an event here
      // to the Auth Service to handle actual authentication and token issuance.
      return res.status(201).json({ message: 'User registered successfully', user: { id: newUser.id, email: newUser.email, username: newUser.username } });
    } catch (error: any) {
      console.error('Error registering user:', error);
      return res.status(500).json({ message: 'Internal server error', error: error.message });
    }
  };
}
