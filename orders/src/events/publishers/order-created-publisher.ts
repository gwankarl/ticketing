import { Publisher, OrderCreatedEvent, Subjects } from '@gwankarltech/common';

export class OrderCreatedPublisher extends Publisher<OrderCreatedEvent> {
  subject: Subjects.OrderCreated = Subjects.OrderCreated;
}
