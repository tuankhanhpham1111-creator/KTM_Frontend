import PasswordChangeForm from "../components/common/PasswordChangeForm";
import { useAuth } from "../context/useAuth";

export default function AdminChangePasswordPage() {
  const { changeAdminPassword } = useAuth();

  return (
    <>
      <span className="eyebrow">ADMIN · BẢO MẬT</span>
      <h1 className="section-title mt-2 mb-1">Đổi mật khẩu</h1>
      <p className="section-copy mb-4">Cập nhật mật khẩu đăng nhập quản trị.</p>
      <PasswordChangeForm
        onChangePassword={changeAdminPassword}
        backTo="/admin/account"
        backLabel="Quay lại tài khoản"
      />
    </>
  );
}
