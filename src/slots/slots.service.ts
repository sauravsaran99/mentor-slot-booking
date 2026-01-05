import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Slot } from './slot.entity';
import { Repository } from 'typeorm';

@Injectable()
export class SlotsService {
  constructor(
    @InjectRepository(Slot)
    private slotRepo: Repository<Slot>,
  ) {}

  createSlot(mentorId: number, startTime: Date, endTime: Date) {
    return this.slotRepo.save({
      mentorId,
      startTime,
      endTime,
      isAvailable: true,
    });
  }

  findAvailableSlots(mentorId: number) {
    return this.slotRepo.find({
      where: { mentorId, isAvailable: true },
    });
  }

  markSlotBooked(slotId: number) {
    return this.slotRepo.update(slotId, { isAvailable: false });
  }
}

