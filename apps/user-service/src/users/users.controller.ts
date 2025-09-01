import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

@Controller('users')
export class UsersController {

    @MessagePattern("get_user")
    getUser (id : number) {
        const user = { id, name: "User 1"}
        return { message: "User retrieved", user }
    }
}
