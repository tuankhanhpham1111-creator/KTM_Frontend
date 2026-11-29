import { useEffect, useState } from "react";
import EmptyState from "../components/common/EmptyState";
import type { Order } from "../types/Order";
import { formatPrice } from "../utils/formatPrice";
import { readOrders, subscribeToOrderChanges } from "../services/orderService";

function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>(readOrders);

  useEffect(() => {
    return subscribeToOrderChanges(setOrders);
  }, []);

  return (
    <>
      <div className="d-flex align-items-start justify-content-between gap-3 flex-wrap mb-4">
        <div>
          <span className="eyebrow">ADMIN · ĐƠN HÀNG</span>
          <h1 className="section-title mt-2 mb-1">Đơn hàng khách đã đặt</h1>
          <p className="section-copy mb-0">
            {orders.length} đơn hàng được lưu trên trình duyệt này.
          </p>
        </div>
        <button
          className="btn btn-outline-brand"
          type="button"
          onClick={() => setOrders(readOrders())}
        >
          Làm mới
        </button>
      </div>

      {orders.length === 0 ? (
        <EmptyState
          title="Chưa có đơn hàng"
          message="Đơn khách đặt trên trình duyệt này sẽ xuất hiện ở đây."
        />
      ) : (
        <div className="d-grid gap-3">
          {orders.map((order) => (
            <article className="order-card" key={order.id}>
              <div className="d-flex align-items-start justify-content-between gap-3 flex-wrap">
                <div>
                  <span className="small text-secondary">Mã đơn</span>
                  <h2 className="h6 fw-bold mt-1">#{order.id}</h2>
                </div>
                <span className="order-status">{order.status}</span>
              </div>

              <div className="row g-3 small mb-3">
                <div className="col-md-6">
                  <strong>{order.customerName}</strong>
                  <div className="text-secondary">{order.phone}</div>
                </div>
                <div className="col-md-6 text-md-end text-secondary">
                  {new Date(order.createdAt).toLocaleString("vi-VN")}
                </div>
                <div className="col-12 text-secondary">
                  Địa chỉ giao hàng: {order.address}
                </div>
              </div>

              <div className="border-top pt-3">
                {order.items.map((item) => (
                  <div className="summary-line" key={item.id}>
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
                {order.note && (
                  <p className="small text-secondary mb-2">
                    Ghi chú: {order.note}
                  </p>
                )}
                <div className="summary-line mb-0">
                  <span>Thanh toán</span>
                  <span>
                    {order.paymentMethod === "cod"
                      ? "Khi nhận hàng"
                      : order.paymentMethod === "wallet"
                        ? "Ví điện tử"
                        : "Thẻ ngân hàng"}
                  </span>
                </div>
                <div className="summary-line summary-total mb-0">
                  <span>Tổng cộng</span>
                  <span>{formatPrice(order.total)}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}

export default AdminOrdersPage;
