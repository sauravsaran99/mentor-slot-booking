import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('bookings')
export class Booking {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userId: number;

  @Column()
  mentorId: number;

  @Column({ default: 'pending' })
  status: 'pending' | 'confirmed' | 'cancelled';
}
