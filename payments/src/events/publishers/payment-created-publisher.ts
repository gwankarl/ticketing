import { Subjects, Publisher, PaymentCreatedEvent } from '@gwankarltech/common';

export class PaymentCreatedPublisher extends Publisher<PaymentCreatedEvent> {
  subject: Subjects.PaymentCreated = Subjects.PaymentCreated;
}
