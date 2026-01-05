import { Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { Roles } from 'src/common/decorators/roles.decorator';
import { AuthGuard } from '@nestjs/passport';

@UseGuards(AuthGuard('jwt'))
@Controller('bookings')
export class BookingsController {
      constructor(private bookingService: BookingsService) {}

@Post(':mentorId/:slotId')
createBooking(
  @Param('mentorId') mentorId: number,
  @Param('slotId') slotId: number,
  @CurrentUser() user,
) {
  console.log('user1', user)
  return this.bookingService.create(
    user.id,
    mentorId,
    slotId,
  );
}


  @Roles('mentor')
@Patch(':id/confirm')
confirm(@Param('id') id: number) {
  return this.bookingService.confirmBooking(id);
}

  

  @Get('me')
  getMyBookings(@CurrentUser() user) {
    return this.bookingService.findUserBookings(user.userId);
  }
}
