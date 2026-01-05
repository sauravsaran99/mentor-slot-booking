import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Mentor } from './mentor.entity';
import { Repository } from 'typeorm';

@Injectable()
export class MentorsService {
     constructor(
    @InjectRepository(Mentor)
    private mentorRepo: Repository<Mentor>,
     ) {}

  create(dto, userId: number) {
    return this.mentorRepo.save({
      ...dto,
      userId,
    });
  }

  findAll() {
    return this.mentorRepo.find();
  }
}
