import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { LoginAuthDto } from './dto/login-auth.dto';
import { RegisterAuthDto } from './dto/register-auth.dto';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) {}

  async register(registerAuthDto: RegisterAuthDto) {
    const { email, password, name } = registerAuthDto;

    // 1. Check if user with this email already exists
    const existingUser = await this.prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      throw new ConflictException('User already exists');
    }

    // 2. Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 3. Create the new user in database
    const newUser = await this.prisma.user.create({
      data: {
        email,
        name,
        password: hashedPassword,
      },
    });

    // 4. Return only the user ID
    return { id: newUser.id };
  }

  async login(loginAuthDto: LoginAuthDto) {
    const { email, password } = loginAuthDto;

    // 1. Find user by email
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    // 2. If user doesn't exist, throw error
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // 3. Compare provided password with stored hash
    const isPasswordValid = await bcrypt.compare(password, user.password);

    // 4. If password doesn't match, throw error
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // 5. Return user data (without password!)
    return {
      id: user.id,
      email: user.email,
      name: user.name,
    };
  }
}
