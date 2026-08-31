import { Publisher, Subjects, TicketUpdatedEvent } from '@gwankarltech/common';

export class TicketUpdatedPublisher extends Publisher<TicketUpdatedEvent> {
  readonly subject = Subjects.TicketUpdated;
}
