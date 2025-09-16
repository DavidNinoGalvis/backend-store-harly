import { Controller, Post, Body } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Post('register')
  register(@Body() body: any) {
    return this.usersService.create(body.username, body.password);
  }

  @Post('login')
  login(@Body() body: any) {
    return this.usersService.login(body.username, body.password);
  }
}
