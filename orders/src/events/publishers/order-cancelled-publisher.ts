import { Subjects, Publisher, OrderCancelledEvent } from '@gwankarltech/common';

export class OrderCancelledPublisher extends Publisher<OrderCancelledEvent> {
  subject: Subjects.OrderCancelled = Subjects.OrderCancelled;
}
