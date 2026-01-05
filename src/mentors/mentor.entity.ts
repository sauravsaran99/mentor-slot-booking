import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('mentors')
export class Mentor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  expertise: string;

  @Column()
  experience: number;

  @Column()
  userId: number;
}
