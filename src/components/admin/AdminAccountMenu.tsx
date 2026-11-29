import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";

export default function AdminAccountMenu() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="admin-account-menu">
      <button
        className="admin-account-trigger"
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        <span className="admin-account-avatar" aria-hidden="true">Q</span>
        <span className="admin-account-name">Quản trị viên</span>
        <span aria-hidden="true">⌄</span>
      </button>
      {open && (
        <div className="account-menu-dropdown" role="menu">
          <Link to="/admin/account" role="menuitem" onClick={() => setOpen(false)}>
            Tài khoản
          </Link>
          <Link to="/admin/password" role="menuitem" onClick={() => setOpen(false)}>
            Đổi mật khẩu
          </Link>
          <button type="button" role="menuitem" onClick={handleLogout}>
            Đăng xuất
          </button>
        </div>
      )}
    </div>
  );
}
