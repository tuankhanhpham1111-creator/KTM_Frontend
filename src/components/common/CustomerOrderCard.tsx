import type { Order } from "../../types/Order";
import { formatPrice } from "../../utils/formatPrice";

interface CustomerOrderCardProps {
  order: Order;
  onCancel?: (orderId: string) => void;
}

export default function CustomerOrderCard({
  order,
  onCancel,
}: CustomerOrderCardProps) {
  const isPending = order.status === "Chờ xác nhận";
  const isCancelled = order.status === "Đã hủy";
  const itemCount = order.items.reduce((count, item) => count + item.quantity, 0);

  return (
    <article className="order-card">
      <div className="d-flex align-items-start justify-content-between gap-3 flex-wrap">
        <div>
          <span className="small text-secondary">Mã đơn</span>
          <h2 className="h6 fw-bold mt-1">#{order.id}</h2>
        </div>
        <span
          className="order-status"
          style={isCancelled ? { backgroundColor: "#fee2e2", color: "#b91c1c" } : undefined}
        >
          {order.status}
        </span>
      </div>
      <div className="d-flex flex-wrap justify-content-between gap-2 small text-secondary">
        <span>{new Date(order.createdAt).toLocaleString("vi-VN")}</span>
        <span>{itemCount} món</span>
        <strong className="text-dark">{formatPrice(order.total)}</strong>
      </div>
      <div className="d-flex align-items-center justify-content-between gap-3 flex-wrap mt-3">
        <div className="small text-secondary">Giao đến: {order.address}</div>
        {isPending && onCancel && (
          <button
            type="button"
            onClick={() => onCancel(order.id)}
            className="btn btn-outline-danger btn-sm rounded-3 px-3"
          >
            Hủy đơn hàng
          </button>
        )}
      </div>
    </article>
  );
}
