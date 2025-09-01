import { Body,Post, Controller, Inject } from '@nestjs/common';
import { ClientProxy, EventPattern, MessagePattern } from '@nestjs/microservices';
import { MICROSERVICES } from 'src/constant';

@Controller('orders')
export class OrdersController {
    constructor(
        @Inject(MICROSERVICES.PRODUCT_SERVICE) private readonly productClient: ClientProxy
    ) {}

    @MessagePattern("create_order")
    createOrder(order: any) {
        console.log(order);
        this.productClient.emit('oder.created',order)
        return{ message: "Order created", order}
    }
   
}
