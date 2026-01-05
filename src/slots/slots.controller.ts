import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from 'src/common/decorators/roles.decorator';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { SlotsService } from './slots.service';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';

@UseGuards(AuthGuard('jwt'), RolesGuard)
@Controller('slots')
export class SlotsController {
  constructor(private slotService: SlotsService) {}

  @Roles('mentor')
  @Post()
  createSlot(
    @Body() body,
    @CurrentUser() user,
  ) {
    console.log('user', user)
    return this.slotService.createSlot(
      user.id,
      body.startTime,
      body.endTime,
    );
  }

  @Get(':mentorId')
  getSlots(@Param('mentorId') mentorId: number) {
    return this.slotService.findAvailableSlots(mentorId);
  }
}

