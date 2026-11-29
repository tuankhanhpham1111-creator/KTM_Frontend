import { Link } from "react-router-dom";

export default function AdminAccountPage() {
  return (
    <>
      <span className="eyebrow">ADMIN · TÀI KHOẢN</span>
      <h1 className="section-title mt-2 mb-1">Tài khoản quản trị</h1>
      <p className="section-copy mb-4">Thông tin đăng nhập khu vực quản trị SEOUL BITE.</p>
      <section className="summary-card" style={{ maxWidth: 560 }}>
        <div className="summary-line">
          <span>Vai trò</span>
          <strong>Quản trị viên</strong>
        </div>
        <div className="summary-line">
          <span>Tên đăng nhập</span>
          <strong>admin</strong>
        </div>
        <Link className="btn btn-outline-brand mt-3" to="/admin/password">
          Đổi mật khẩu
        </Link>
      </section>
    </>
  );
}
