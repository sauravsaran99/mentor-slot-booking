import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { MentorsService } from './mentors.service';
import { Roles } from 'src/common/decorators/roles.decorator';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';

@UseGuards(AuthGuard('jwt'), RolesGuard)
@Controller('mentors')
export class MentorsController {
      constructor(private mentorService: MentorsService) {}

  @Roles('mentor')
  @Post()
  createMentor(
    @Body() body,
    @CurrentUser() user,
  ) {
    return this.mentorService.create(body, user.id);
  }

  @Get()
  getMentors() {
    return this.mentorService.findAll();
  }
}
