import { Link, NavLink, Outlet } from "react-router-dom";
import AdminAccountMenu from "./AdminAccountMenu";

function AdminLayout() {
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link className="brand-mark text-white" to="/">
          <span className="brand-symbol">S</span>
          <span>SEOUL BITE</span>
        </Link>
        <span className="admin-label">QUẢN TRỊ</span>
        <NavLink to="/admin" end>Quản lý thực đơn</NavLink>
        <NavLink to="/admin/orders">Đơn hàng</NavLink>
        <Link to="/" className="admin-side-link">Xem cửa hàng</Link>
      </aside>
      <div className="admin-content">
        <header className="admin-topbar">
          <span>Xin chào, Quản trị viên</span>
          <div className="d-flex align-items-center gap-3">
            <Link to="/" className="text-brand">Mở cửa hàng ↗</Link>
            <AdminAccountMenu />
          </div>
        </header>
        <main className="container-fluid p-3 p-lg-5">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
