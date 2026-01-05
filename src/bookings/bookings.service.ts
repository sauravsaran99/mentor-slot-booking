import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Booking } from './booking.entity';
import { Repository } from 'typeorm';
import { SlotsService } from 'src/slots/slots.service';
import { Slot } from 'src/slots/slot.entity';

@Injectable()
export class BookingsService {
      constructor(
    @InjectRepository(Booking)
    private bookingRepo: Repository<Booking>,
    private slotService: SlotsService, 

  ) {}

async create(userId: number, mentorId: number, slotId: number) {
  const queryRunner = this.bookingRepo.manager.connection.createQueryRunner();

  await queryRunner.connect();
  await queryRunner.startTransaction();

  try {
    await queryRunner.manager.update(Slot, slotId, {
      isAvailable: false,
    });

    const booking = queryRunner.manager.create(Booking, {
      userId,
      mentorId,
      status: 'pending',
    });

    await queryRunner.manager.save(booking);

    await queryRunner.commitTransaction();
    return booking;
  } catch (err) {
    await queryRunner.rollbackTransaction();
    throw err;
  } finally {
    await queryRunner.release();
  }
}



confirmBooking(bookingId: number) {
  return this.bookingRepo.update(bookingId, {
    status: 'confirmed',
  });
}


  findUserBookings(userId: number) {
    return this.bookingRepo.find({ where: { userId } });
  }
}
