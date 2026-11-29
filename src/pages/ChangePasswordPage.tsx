import { Navigate } from "react-router-dom";
import PageHero from "../components/common/PageHero";
import PasswordChangeForm from "../components/common/PasswordChangeForm";
import { useAuth } from "../context/useAuth";

export default function ChangePasswordPage() {
  const { customer, isCustomerLoggedIn, changeCustomerPassword } = useAuth();

  if (!isCustomerLoggedIn || !customer) {
    return (
      <Navigate to="/login" replace state={{ from: "/account/password" }} />
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Bảo mật tài khoản"
        title="Đổi mật khẩu"
        description={`Cập nhật mật khẩu cho tài khoản @${customer.username}.`}
      />
      <section className="section-pad">
        <div className="container-wide">
          <div className="mx-auto" style={{ maxWidth: 560 }}>
            <PasswordChangeForm
              onChangePassword={changeCustomerPassword}
              backTo="/account"
              backLabel="Quay lại tài khoản"
            />
          </div>
        </div>
      </section>
    </>
  );
}
