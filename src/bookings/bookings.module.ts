import { Module } from '@nestjs/common';
import { BookingsController } from './bookings.controller';
import { BookingsService } from './bookings.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Booking } from './booking.entity';
import { SlotsModule } from 'src/slots/slots.module';

@Module({
   imports: [TypeOrmModule.forFeature([Booking]), SlotsModule],
  controllers: [BookingsController],
  providers: [BookingsService]
})
export class BookingsModule {}
