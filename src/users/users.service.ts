import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './user.schema';

@Injectable()
export class UsersService {
  constructor(@InjectModel('User') private userModel: Model<User>) {}

  create(username: string, password: string) {
    return this.userModel.create({ username, password });
  }

  async login(username: string, password: string) {
    const user = await this.userModel.findOne({ username, password });
    return user
      ? { message: 'Login exitoso' }
      : { message: 'Credenciales inválidas' };
  }
}
