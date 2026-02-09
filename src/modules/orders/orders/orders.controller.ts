import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { GetUser } from '../../identity/auth/decorators/get-user.decorator';
import { JwtAuthGuard } from '../../identity/auth/guards/jwt-auth.guard';
import { User } from '../../identity/users/entities/users.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrdersService } from './orders.service';

@ApiTags('Orders')
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new order and initiate payment (Public)' })
  async create(@Body() createOrderDto: CreateOrderDto) {
    // Note: On pourrait aussi tenter de récupérer l'utilisateur si authentifié, 
    // mais pour l'instant on suit le cahier des charges (commande sans auth)
    return this.ordersService.create(null, createOrderDto);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'List user orders' })
  findAll(@GetUser() user: User) {
    return this.ordersService.findAll(user.id);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get order details' })
  findOne(@GetUser() user: User, @Param('id') id: string) {
    return this.ordersService.findOne(id, user.id);
  }
}
