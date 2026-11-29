// [GIỮ NGUYÊN] Các import gốc của CheckoutPage
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import EmptyState from "../components/common/EmptyState";
import PageHero from "../components/common/PageHero";
import { useCart } from "../context/useCart";
import type { CheckoutForm } from "../types/CheckoutForm";
import type { Order } from "../types/Order";
import { saveOrder } from "../services/orderService";
import { formatPrice } from "../utils/formatPrice";

// [THÊM MỚI] Import useAuth để lấy thông tin khách hàng đã lưu ở /account
import { useAuth } from "../context/useAuth";

// [GIỮ NGUYÊN] Form khởi tạo mặc định
const initialForm: CheckoutForm = {
  fullName: "",
  phone: "",
  address: "",
  note: "",
  paymentMethod: "cod",
};

function CheckoutPage() {
  // [GIỮ NGUYÊN] Hook giỏ hàng & điều hướng
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const nameRef = useRef<HTMLInputElement>(null);

  // [THÊM MỚI] Lấy thông tin khách hàng đang đăng nhập
  const { customer, isCustomerLoggedIn } = useAuth();

  // [CẬP NHẬT] Khởi tạo form kèm thông tin khách hàng nếu đã đăng nhập
  const [form, setForm] = useState<CheckoutForm>(() => ({
    ...initialForm,
    fullName: isCustomerLoggedIn && customer ? customer.name : "",
    phone: isCustomerLoggedIn && customer ? (customer.phone ?? "") : "",
    address: isCustomerLoggedIn && customer ? (customer.address ?? "") : "",
  }));

  // [GIỮ NGUYÊN] Các state & tính phí giao hàng gốc
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const deliveryFee = subtotal >= 199000 ? 0 : 15000;

  // [THÊM MỚI] Đồng bộ lại nếu thông tin customer thay đổi sau khi mount
  useEffect(() => {
    if (isCustomerLoggedIn && customer) {
      setForm((prev) => ({
        ...prev,
        fullName: prev.fullName || customer.name,
        phone: prev.phone || (customer.phone ?? ""),
        address: prev.address || (customer.address ?? ""),
      }));
    }
  }, [customer, isCustomerLoggedIn]);

  // [GIỮ NGUYÊN] Focus ô tên khi mở trang
  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  // [GIỮ NGUYÊN] Toàn bộ logic submit & lưu đơn hàng gốc
  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const phonePattern = /^(0|\+84)\d{9,10}$/;
    if (
      !form.fullName.trim() ||
      !phonePattern.test(form.phone.replaceAll(" ", "")) ||
      !form.address.trim()
    ) {
      setError(
        "Vui lòng nhập họ tên, số điện thoại hợp lệ và địa chỉ giao hàng.",
      );
      return;
    }
    const order: Order = {
      id: `ORD${Date.now().toString().slice(-6)}`,
      customerId: customer!.id,
      items,
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
      status: "Chờ xác nhận",
      createdAt: new Date().toISOString(),
      customerName: form.fullName.trim(),
      phone: form.phone,
      address: form.address.trim(),
      note: form.note.trim(),
      paymentMethod: form.paymentMethod,
    };
    try {
      saveOrder(order);
      clearCart();
      setError("");
      setSuccess(true);
      window.setTimeout(() => navigate("/orders"), 1300);
    } catch {
      setError("Chưa lưu được đơn hàng. Vui lòng thử lại.");
    }
  };

  // [GIỮ NGUYÊN] Giao diện trống giỏ hàng & form thanh toán gốc
  if (items.length === 0 && !success)
    return (
      <section className="section-pad">
        <div className="container-wide">
          <EmptyState
            title="Bạn chưa có món trong giỏ"
            message="Chọn món trước khi thanh toán nhé."
          />
        </div>
      </section>
    );

  if (!isCustomerLoggedIn) {
    return <Navigate to="/login" replace state={{ from: "/checkout" }} />;
  }

  return (
    <>
      <PageHero
        eyebrow="Chỉ còn một bước"
        title="Thông tin giao hàng"
        description="Bếp sẽ bắt đầu chuẩn bị ngay sau khi bạn đặt món."
      />
      <section className="section-pad">
        <div className="container-wide">
          {success && (
            <div className="alert alert-success" role="status">
              <strong>Đặt hàng thành công!</strong> Seoul Bite đang xác nhận đơn
              của bạn.
            </div>
          )}
          <div className="row g-4">
            <div className="col-lg-7">
              <form className="form-card" onSubmit={handleSubmit}>
                <h2 className="h5 fw-bold mb-4">Thông tin người nhận</h2>
                <div className="mb-3">
                  <label className="form-label" htmlFor="full-name">
                    Họ và tên
                  </label>
                  <input
                    ref={nameRef}
                    className="form-control"
                    id="full-name"
                    value={form.fullName}
                    onChange={(event) =>
                      setForm({ ...form, fullName: event.target.value })
                    }
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label" htmlFor="phone">
                    Số điện thoại
                  </label>
                  <input
                    className="form-control"
                    id="phone"
                    type="tel"
                    placeholder="09xxxxxxxx"
                    value={form.phone}
                    onChange={(event) =>
                      setForm({ ...form, phone: event.target.value })
                    }
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label" htmlFor="address">
                    Địa chỉ giao hàng
                  </label>
                  <input
                    className="form-control"
                    id="address"
                    value={form.address}
                    onChange={(event) =>
                      setForm({ ...form, address: event.target.value })
                    }
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label" htmlFor="note">
                    Ghi chú cho quán{" "}
                    <span className="text-secondary fw-normal">
                      (không bắt buộc)
                    </span>
                  </label>
                  <textarea
                    className="form-control"
                    id="note"
                    rows={2}
                    value={form.note}
                    onChange={(event) =>
                      setForm({ ...form, note: event.target.value })
                    }
                  />
                </div>
                <fieldset className="mb-4">
                  <legend className="form-label">Phương thức thanh toán</legend>
                  <label className="form-check border rounded-3 p-3 ps-5">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="payment"
                      value="cod"
                      checked
                      readOnly
                    />
                    Thanh toán khi nhận hàng
                  </label>
                </fieldset>
                {error && (
                  <p className="text-danger" role="alert">
                    {error}
                  </p>
                )}
                <button className="btn btn-brand btn-lg w-100" type="submit">
                  Xác nhận đặt hàng
                </button>
              </form>
            </div>
            <div className="col-lg-5">
              <aside className="summary-card">
                <h2 className="h5 fw-bold mb-4">Đơn hàng của bạn</h2>
                {items.map((item) => (
                  <div className="summary-line" key={item.id}>
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
                <div className="summary-line">
                  <span>Tạm tính</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="summary-line">
                  <span>Phí giao hàng</span>
                  <span>
                    {deliveryFee ? formatPrice(deliveryFee) : "Miễn phí"}
                  </span>
                </div>
                <div className="summary-line summary-total">
                  <span>Tổng cộng</span>
                  <span>{formatPrice(subtotal + deliveryFee)}</span>
                </div>
                <Link className="small text-brand" to="/cart">
                  Chỉnh sửa giỏ hàng
                </Link>
              </aside>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default CheckoutPage;
