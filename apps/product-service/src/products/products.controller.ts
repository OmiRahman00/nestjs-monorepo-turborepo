import { Controller } from '@nestjs/common';
import { EventPattern, MessagePattern } from '@nestjs/microservices';

@Controller('products')
export class ProductsController {

    @MessagePattern("get_products")
    createOrder (id : number) {
        const product = { id, name: "Product 1", price: 100 }
        return { message: "Products retrieved", product }
    }
    @EventPattern("oder.created")
    async updateStock ( order : { id: number, productId: number}){
        console.log(order.productId);
    }
}
