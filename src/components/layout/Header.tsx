import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../../context/useCart";
import { useAuth } from "../../context/useAuth";

const navItems = [
  { to: "/", label: "Trang chủ" },
  { to: "/menu", label: "Thực đơn" },
  { to: "/about", label: "Câu chuyện" },
  { to: "/orders", label: "Đơn hàng" },
];

function Header() {
  const { itemCount } = useCart();
  const { isAdmin, isCustomerLoggedIn, customer, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const accountMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (
        event.target instanceof Node &&
        !accountMenuRef.current?.contains(event.target)
      ) {
        setAccountMenuOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setAccountMenuOpen(false);
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  const handleLogout = () => {
    setAccountMenuOpen(false);
    logout();
    navigate("/");
  };

  return (
    <>
      <div className="top-note">
        Giao hàng miễn phí cho đơn từ 199.000đ · Mở cửa 10:00–22:00
      </div>
      <header className="site-header navbar">
        <div className="container-wide nav-inner">
          <Link className="brand-mark" to="/" aria-label="SEOUL BITE trang chủ">
            <span className="brand-symbol">S</span>
            <span>SEOUL BITE</span>
          </Link>
          <nav className="nav-links" aria-label="Điều hướng chính">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === "/"}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="nav-actions">
            {isAdmin ? (
              <>
                <Link className="btn btn-outline-brand px-3" to="/admin">
                  Trang quản trị
                </Link>
                <button
                  className="btn btn-outline-brand px-3"
                  type="button"
                  onClick={handleLogout}
                >
                  Đăng xuất
                </button>
              </>
            ) : isCustomerLoggedIn && customer ? (
              <div className="account-menu" ref={accountMenuRef}>
                <button
                  className="account-menu-trigger"
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={accountMenuOpen}
                  onClick={() => setAccountMenuOpen((open) => !open)}
                >
                  <span className="account-avatar" aria-hidden="true">
                    {customer.name.trim().charAt(0).toLocaleUpperCase("vi-VN")}
                  </span>
                  <span className="account-menu-name">{customer.name}</span>
                  <span aria-hidden="true">⌄</span>
                </button>
                {accountMenuOpen && (
                  <div className="account-menu-dropdown" role="menu">
                    <Link
                      to="/account"
                      role="menuitem"
                      onClick={() => setAccountMenuOpen(false)}
                    >
                      Tài khoản
                    </Link>
                    <Link
                      to="/account/password"
                      role="menuitem"
                      onClick={() => setAccountMenuOpen(false)}
                    >
                      Đổi mật khẩu
                    </Link>
                    <button type="button" role="menuitem" onClick={handleLogout}>
                      Đăng xuất
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link className="admin-nav-link" to="/login">
                Đăng nhập
              </Link>
            )}
            <Link className="btn btn-brand px-3 px-lg-4 header-order-link" to="/menu">
              Đặt món
            </Link>
            <Link
              className="cart-link"
              to="/cart"
              aria-label={`Giỏ hàng, ${itemCount} món`}
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L20.5 8H6" />
                <circle cx="10" cy="20" r="1" />
                <circle cx="18" cy="20" r="1" />
              </svg>
              {itemCount > 0 && <span className="cart-count">{itemCount}</span>}
            </Link>
            <button
              type="button"
              className="mobile-menu-button"
              aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="mobile-drawer" aria-label="Điều hướng di động">
            {isAdmin && (
              <Link
                className="mobile-login-link"
                to="/admin"
                onClick={() => setMenuOpen(false)}
              >
                Trang quản trị
              </Link>
            )}
            <Link
              className="btn btn-brand mobile-order-link"
              to="/menu"
              onClick={() => setMenuOpen(false)}
            >
              Đặt món →
            </Link>
            {!isAdmin && !isCustomerLoggedIn && (
              <Link
                className="mobile-login-link"
                to="/login"
                onClick={() => setMenuOpen(false)}
              >
                Đăng nhập
              </Link>
            )}
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}

export default Header;
