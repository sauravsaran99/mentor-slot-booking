import { Module } from '@nestjs/common';
import { MentorsController } from './mentors.controller';
import { MentorsService } from './mentors.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mentor } from './mentor.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Mentor])],
  controllers: [MentorsController],
  providers: [MentorsService]
})
export class MentorsModule {}
