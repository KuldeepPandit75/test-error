// [ERR-INT-10] Integration Error: Event producer emits flat camelCase while consumer expects nested dot-case envelope
export interface ProducerOrderEvent {
  eventType: "ORDER_CREATED";
  orderId: number;
}

export interface ConsumerOrderEnvelope {
  type: "order.created";
  payload: { id: string };
}

export function consumeOrderEvent(event: ConsumerOrderEnvelope): string {
  return event.payload.id.toUpperCase();
}

export function simulateBrokenQueueBridge() {
  const produced: ProducerOrderEvent = { eventType: "ORDER_CREATED", orderId: 101 };
  return consumeOrderEvent(produced as unknown as ConsumerOrderEnvelope);
}
