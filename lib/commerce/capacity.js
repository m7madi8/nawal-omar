import {
  BOOKING_STATUS,
  ORDER_STATUS,
  PAYMENT_STATUS,
  requiresGatewayConfirmation,
} from './constants.js';
import { getEvent } from './catalog/events.js';
import { SUPABASE_TABLE_ORDER_ITEMS, SUPABASE_TABLE_ORDERS, supabaseSelect } from './supabase.js';

export async function countReservedSeats(eventId) {
  const items = await supabaseSelect(
    SUPABASE_TABLE_ORDER_ITEMS,
    `commerce_type=eq.event&item_id=eq.${encodeURIComponent(eventId)}&select=quantity,order_id`,
  );

  if (!items?.length) return 0;

  const orderIds = [...new Set(items.map((item) => item.order_id).filter(Boolean))];
  if (!orderIds.length) return 0;

  const orderFilter = orderIds.map((id) => `id.eq.${id}`).join(',');
  const orders = await supabaseSelect(
    SUPABASE_TABLE_ORDERS,
    `or=(${orderFilter})&select=id,status,payment_status,payment_method`,
  );

  const activeOrderIds = new Set(
    (orders || [])
      .filter((order) => {
        if (![ORDER_STATUS.PENDING, ORDER_STATUS.CONFIRMED].includes(order.status)) return false;
        if (order.payment_status === PAYMENT_STATUS.CANCELLED) return false;
        if (requiresGatewayConfirmation(order.payment_method)) {
          return (
            order.payment_status === PAYMENT_STATUS.PAID ||
            order.payment_status === PAYMENT_STATUS.PARTIALLY_PAID
          );
        }
        return true;
      })
      .map((order) => order.id),
  );

  return items.reduce((sum, item) => {
    if (!activeOrderIds.has(item.order_id)) return sum;
    return sum + (Number(item.quantity) || 1);
  }, 0);
}

export async function getCapacityState(eventId) {
  const event = getEvent(eventId);
  if (!event) {
    return {
      capacity: null,
      reservedSeats: 0,
      availableSeats: null,
      bookingStatus: BOOKING_STATUS.CLOSED,
    };
  }

  const capacity = event.capacity ?? null;
  const reservedSeats = await countReservedSeats(eventId);
  const availableSeats = capacity === null ? null : Math.max(0, capacity - reservedSeats);

  let bookingStatus = event.bookingStatus || BOOKING_STATUS.OPEN;
  if (bookingStatus === BOOKING_STATUS.OPEN && capacity !== null && availableSeats <= 0) {
    bookingStatus = BOOKING_STATUS.SOLD_OUT;
  }

  return {
    capacity,
    reservedSeats,
    availableSeats,
    bookingStatus,
  };
}

async function countReservedRetreatSeats(retreatId, retreatDate = null) {
  const items = await supabaseSelect(
    SUPABASE_TABLE_ORDER_ITEMS,
    `commerce_type=eq.retreat&item_id=eq.${encodeURIComponent(retreatId)}&select=quantity,order_id,metadata`,
  );
  if (!items?.length) return 0;

  const orderIds = [...new Set(items.map((item) => item.order_id).filter(Boolean))];
  if (!orderIds.length) return 0;

  const orderFilter = orderIds.map((id) => `id.eq.${id}`).join(',');
  const orders = await supabaseSelect(
    SUPABASE_TABLE_ORDERS,
    `or=(${orderFilter})&select=id,status,payment_status,payment_method,metadata`,
  );

  const activeOrderIds = new Set(
    (orders || [])
      .filter((order) => {
        if (![ORDER_STATUS.PENDING, ORDER_STATUS.CONFIRMED].includes(order.status)) return false;
        if (order.payment_status === PAYMENT_STATUS.CANCELLED) return false;
        if (requiresGatewayConfirmation(order.payment_method)) {
          return (
            order.payment_status === PAYMENT_STATUS.PAID ||
            order.payment_status === PAYMENT_STATUS.PARTIALLY_PAID
          );
        }
        return true;
      })
      .map((order) => order.id),
  );

  const itemsMap = new Map(items.map((item) => [item.order_id, item]));
  return orders.reduce((sum, order) => {
    if (!activeOrderIds.has(order.id)) return sum;
    const item = itemsMap.get(order.id);
    if (!item) return sum;

    if (retreatDate) {
      const itemDate = item?.metadata?.retreatDate || order?.metadata?.retreatDate || '';
      if (itemDate !== retreatDate) return sum;
    }

    return sum + (Number(item.quantity) || 1);
  }, 0);
}

export async function assertAvailability({ commerceType, itemId, quantity = 1, retreatDate = null }) {
  if (commerceType === 'retreat') {
    const { getRetreat } = await import('./catalog/retreats.js');
    const retreat = getRetreat(itemId);
    if (!retreat) {
      const error = new Error('Unknown retreat');
      error.code = 'UNKNOWN_ITEM';
      throw error;
    }
    if (retreat.bookingStatus === BOOKING_STATUS.CLOSED) {
      const error = new Error('Registration is closed for this retreat');
      error.code = 'BOOKING_CLOSED';
      throw error;
    }
    if (retreat.bookingStatus === BOOKING_STATUS.SOLD_OUT) {
      const error = new Error('This retreat is fully booked');
      error.code = 'SOLD_OUT';
      throw error;
    }

    // For new-year-features with date selection, check per-date capacity
    if (itemId === 'new-year-features' && retreatDate) {
      const { NYF_DEFAULT_CAPACITY } = await import('../localRetreats/newYearFeaturesCommerce.js');
      const capacity = NYF_DEFAULT_CAPACITY;
      const reserved = await countReservedRetreatSeats(itemId, retreatDate);
      const available = Math.max(0, capacity - reserved);
      const qty = Math.max(1, Number(quantity) || 1);
      if (qty > available) {
        const error = new Error('Not enough spots available for this date');
        error.code = 'INSUFFICIENT_CAPACITY';
        throw error;
      }
      return { ok: true, capacity: { capacity, reservedSeats: reserved, availableSeats: available } };
    }

    const capacity = retreat.capacity ?? null;
    if (capacity === null) return { ok: true };
    const reserved = await countReservedRetreatSeats(itemId);
    const available = Math.max(0, capacity - reserved);
    const qty = Math.max(1, Number(quantity) || 1);
    if (qty > available) {
      const error = new Error('Not enough spots available');
      error.code = 'INSUFFICIENT_CAPACITY';
      throw error;
    }
    return { ok: true, capacity: { capacity, reservedSeats: reserved, availableSeats: available } };
  }

  if (commerceType !== 'event') return { ok: true };

  const event = getEvent(itemId);
  if (!event) {
    const error = new Error('Unknown event');
    error.code = 'UNKNOWN_ITEM';
    throw error;
  }

  if (event.bookingStatus === BOOKING_STATUS.CLOSED) {
    const error = new Error('Registration is closed for this event');
    error.code = 'BOOKING_CLOSED';
    throw error;
  }

  const state = await getCapacityState(itemId);
  if (state.bookingStatus === BOOKING_STATUS.SOLD_OUT) {
    const error = new Error('This event is sold out');
    error.code = 'SOLD_OUT';
    throw error;
  }

  const qty = Math.max(1, Number(quantity) || 1);
  if (state.capacity !== null && state.availableSeats !== null && qty > state.availableSeats) {
    const error = new Error('Not enough seats available');
    error.code = 'INSUFFICIENT_CAPACITY';
    throw error;
  }

  return { ok: true, capacity: state };
}
