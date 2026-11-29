import type { Order, OrderStatus } from "../types/Order";

const ORDERS_STORAGE_KEY = "seoul-bite-orders";

export function readOrders(): Order[] {
  try {
    const value: unknown = JSON.parse(
      localStorage.getItem(ORDERS_STORAGE_KEY) ?? "[]",
    );
    return Array.isArray(value) ? (value as Order[]) : [];
  } catch {
    return [];
  }
}

export function saveOrder(order: Order): Order[] {
  const orders = [order, ...readOrders()];
  localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  return orders;
}

export function updateOrderStatus(
  orderId: string,
  status: OrderStatus,
): Order[] {
  const orders = readOrders().map((order) =>
    order.id === orderId ? { ...order, status } : order,
  );
  localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  return orders;
}

export function subscribeToOrderChanges(listener: (orders: Order[]) => void) {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === ORDERS_STORAGE_KEY || event.key === null) {
      listener(readOrders());
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => window.removeEventListener("storage", handleStorage);
}
