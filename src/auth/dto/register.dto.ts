import { IsEmail, IsIn, IsNotEmpty, IsOptional, MinLength } from 'class-validator';

const ROLES = ['user', 'mentor', 'admin'];

export class RegisterDto {
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @MinLength(6)
  password: string;

  @IsIn(ROLES)
  @IsOptional() 
  role?: 'user' | 'mentor' | 'admin';
}
