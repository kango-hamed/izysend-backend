
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InitiatePaymentDto } from '../../payments/dto/payment.dto';
import { PaymentProviderType } from '../../payments/interfaces/payment-provider.interface';
import { PaymentsService } from '../../payments/payments.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { Order } from './entities/orders.entity';
import { OrderStatus } from './enums/order-status.enum';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private ordersRepository: Repository<Order>,
    private paymentsService: PaymentsService,
    // Injecter EnseignesService si besoin de valider l'enseigne, mais on peut faire confiance à la FK pour l'instant
    // private enseignesService: EnseignesService,
  ) {}

  async create(userId: string | null, createOrderDto: CreateOrderDto): Promise<Order> {
    // 1. Créer la commande en statut PENDING
    const order = this.ordersRepository.create({
      ...createOrderDto,
      userId,
      status: OrderStatus.PENDING,
    });
    
    const savedOrder = await this.ordersRepository.save(order);

    try {
      // 2. Initier le paiement
      // TODO: Déterminer le provider dynamiquement ou via le DTO
      // Pour l'instant on hardcode STRIPE ou on l'ajoute au DTO
      // Supposons que le frontend envoie le provider ou qu'on le déduit
      const provider = PaymentProviderType.STRIPE; 

      const paymentDto: InitiatePaymentDto = {
        amount: savedOrder.amount,
        currency: savedOrder.currency,
        provider: provider,
        metadata: {
          orderId: savedOrder.id,
          userId: userId || 'GUEST',
        },
      };

      const transactionId = await this.paymentsService.initiatePayment(paymentDto);

      // 3. Mettre à jour avec l'ID de paiement
      savedOrder.paymentId = transactionId;
      savedOrder.status = OrderStatus.PROCESSING; // Ou rester en PENDING selon le flow
      return this.ordersRepository.save(savedOrder);

    } catch (error) {
      console.error('Payment initiation failed', error);
      savedOrder.status = OrderStatus.FAILED;
      await this.ordersRepository.save(savedOrder);
      throw new BadRequestException('Payment initiation failed');
    }
  }

  async findAll(userId: string): Promise<Order[]> {
    return this.ordersRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
      relations: ['user'], // On évite de charger 'enseigne' si elle n'est pas configurée en relation
    });
  }

  async findOne(id: string, userId: string): Promise<Order> {
    const order = await this.ordersRepository.findOne({
      where: { id, userId },
      relations: ['user'],
    });

    if (!order) {
      throw new NotFoundException(`Order #${id} not found`);
    }

    return order;
  }
}
