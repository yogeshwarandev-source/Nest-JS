import { Inject, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from './user.model';

@Injectable()
export class UsersService {

    constructor( @InjectModel(User)
    private userModel: typeof User,) {}
    async getusers() {
        return 'Users working';
    }
    async CreateUser(data:any) {
   let res = await this.userModel.create(data);
   return res
    }
}
