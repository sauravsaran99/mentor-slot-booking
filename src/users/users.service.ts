import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,

    @Inject('APP_LOGGER') private logger: any,
  ) {}

  findAll() {
    return this.userRepo.find();
  }

  create(user: Partial<User>) {
    return this.userRepo.save(user);
  }

  async becomeMentor(userId: number) {
    const user = await this.userRepo.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new BadRequestException('User not found');
    }

    if (user.role === 'mentor') {
      throw new BadRequestException('User is already a mentor');
    }

    user.role = 'mentor';
    return this.userRepo.save(user);
  }

  async update(id: number, dto: UpdateUserDto) {
  return this.userRepo.update(id, dto);
}


  async findById(id: number) {
  return this.userRepo.findOne({
    where: { id },
  });
}

  async findByEmail(email: string) {
  return this.userRepo.findOne({
    where: { email },
  });
  
}

}
