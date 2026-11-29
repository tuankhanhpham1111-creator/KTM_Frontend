import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import EmptyState from "../components/common/EmptyState";
import CustomerOrderCard from "../components/common/CustomerOrderCard";
import PageHero from "../components/common/PageHero";
import { useAuth } from "../context/useAuth";
import type { Order } from "../types/Order";
import {
  readOrders,
  subscribeToOrderChanges,
  updateOrderStatus,
} from "../services/orderService";

function OrdersPage() {
  const { customer, isCustomerLoggedIn } = useAuth();
  const [orders, setOrders] = useState<Order[]>(readOrders);

  useEffect(() => {
    return subscribeToOrderChanges(setOrders);
  }, []);

  const customerOrders = customer
    ? orders.filter((order) => order.customerId === customer.id)
    : [];

  const handleCancelOrder = (orderId: string) => {
    const confirmed = window.confirm(
      `Bạn có chắc chắn muốn hủy đơn hàng #${orderId} không?`,
    );
    if (!confirmed) return;

    setOrders(updateOrderStatus(orderId, "Đã hủy"));
  };

  if (!isCustomerLoggedIn || !customer) {
    return (
      <>
        <PageHero eyebrow="Theo dõi vị ngon" title="Đơn hàng của bạn" />
        <section className="section-pad">
          <div className="container-wide">
            <div className="state-panel">
              <span className="state-icon" aria-hidden="true">🔐</span>
              <h2>Mời bạn đăng nhập để xem đơn hàng</h2>
              <p>Đăng nhập vào tài khoản để theo dõi các đơn hàng của bạn.</p>
              <Link
                className="btn btn-brand"
                to="/login"
                state={{ from: "/orders" }}
              >
                Đăng nhập
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Theo dõi vị ngon"
        title="Đơn hàng của bạn"
        description="Cảm ơn bạn đã chọn Seoul Bite cho bữa ăn hôm nay."
      />

      <section className="section-pad">
        <div className="container-wide">
          {customerOrders.length === 0 ? (
            <EmptyState
              title="Bạn chưa có đơn hàng nào"
              message="Khám phá menu và chọn món Hàn bạn yêu thích."
            />
          ) : (
            <div className="d-grid gap-3">
              {customerOrders.map((order) => (
                <CustomerOrderCard
                  key={order.id}
                  order={order}
                  onCancel={handleCancelOrder}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default OrdersPage;
