import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { OrderConfirmedEvent } from '../../domain/events/order-confirmed.event';
import { Inject } from '@nestjs/common';
import {
  NOTIFICATION_SERVICE,
  type NotificationPort,
} from '../../../customers/application/ports/notification.port';

@EventsHandler(OrderConfirmedEvent)
export class OrderConfirmedHandler implements IEventHandler<OrderConfirmedEvent> {
  constructor(
    @Inject(NOTIFICATION_SERVICE)
    private readonly notificationService: NotificationPort,
  ) {}

  async handle(event: OrderConfirmedEvent) {
    const { street, city, state, zipCode, country } = event.shippingAddress;

    await this.notificationService.sendNotification({
      recipientId: 'shipping@cleanshop.com',
      subject: 'Order ready to Ship',
      message:
        `Order ${event.orderId} has been paid and is ready for shipment.\n` +
        `Ship to: ${street}, ${city}, ${state} ${zipCode} ${country}`,
    });
  }
}
