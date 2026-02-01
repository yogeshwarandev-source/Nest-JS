import { Controller,Get,Post,Put,Body,HttpStatus, HttpCode } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
    constructor(private userservice : UsersService) {}
    @Get()
    @HttpCode(HttpStatus.OK)
    async getUsers() {
        let res = await this.userservice.getusers()
        return {
                  statusCode: HttpStatus.OK,
                  message: 'User created successfully',
                  data: res
        }
    }
    @Post()
    @HttpCode(HttpStatus.CREATED)
    async createUser(@Body() body:any) {
         let res = await this.userservice.CreateUser(body)
                 return {
                  statusCode: HttpStatus.CREATED,
                  message: 'User created successfully',
                  data: res
        }
    }
}
