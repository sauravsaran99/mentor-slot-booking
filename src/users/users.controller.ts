import { Controller, Get, Post, Body, UseGuards, Delete, Patch, Param, ParseIntPipe } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { AuthGuard } from '@nestjs/passport';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { UpdateUserDto } from './dto/update-user.dto';

@UseGuards(AuthGuard('jwt'), RolesGuard)
@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get(':id')
  getUser(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.findById(id);
  }


  @Get('profile')
  getProfile(@CurrentUser() user) {
  return user;
  }

  @Patch(':id')
  updateUser(
  @Param('id') id: number,
  @Body() dto: UpdateUserDto,
  ) {
    return this.usersService.update(id, dto);
  }

  @Post()
  createUser(@Body() body: CreateUserDto) {
    return this.usersService.create(body);
  }

  @Post('become-mentor')
  becomeMentor(@CurrentUser() user) {
    return this.usersService.becomeMentor(user.userId);
  }

  @Roles('admin')
  @Delete(':id')
  deleteUser() {
    return 'Only admin can delete';
  }
}
