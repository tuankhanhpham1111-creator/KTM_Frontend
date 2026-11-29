import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";

interface PasswordChangeFormProps {
  backTo: string;
  backLabel: string;
  onChangePassword: (
    currentPassword: string,
    newPassword: string,
  ) => { ok: boolean; message?: string };
}

export default function PasswordChangeForm({
  backTo,
  backLabel,
  onChangePassword,
}: PasswordChangeFormProps) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSuccess(false);

    if (newPassword !== confirmPassword) {
      setError("Mật khẩu xác nhận không khớp.");
      return;
    }

    const result = onChangePassword(currentPassword, newPassword);
    if (!result.ok) {
      setError(result.message ?? "Không đổi được mật khẩu. Vui lòng thử lại.");
      return;
    }

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setSuccess(true);
  };

  return (
    <form className="form-card" style={{ maxWidth: 560 }} onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label" htmlFor="change-current-password">
          Mật khẩu hiện tại
        </label>
        <input
          className="form-control"
          id="change-current-password"
          type="password"
          autoComplete="current-password"
          value={currentPassword}
          onChange={(event) => setCurrentPassword(event.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <label className="form-label" htmlFor="change-new-password">
          Mật khẩu mới
        </label>
        <input
          className="form-control"
          id="change-new-password"
          type="password"
          autoComplete="new-password"
          minLength={3}
          value={newPassword}
          onChange={(event) => setNewPassword(event.target.value)}
          required
        />
        <div className="form-text">Mật khẩu cần ít nhất 3 ký tự.</div>
      </div>
      <div className="mb-4">
        <label className="form-label" htmlFor="change-confirm-password">
          Xác nhận mật khẩu mới
        </label>
        <input
          className="form-control"
          id="change-confirm-password"
          type="password"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          required
        />
      </div>
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      {success && <div className="alert alert-success" role="status">Đổi mật khẩu thành công.</div>}
      <div className="d-flex flex-wrap gap-2">
        <button className="btn btn-brand" type="submit">Cập nhật mật khẩu</button>
        <Link className="btn btn-outline-brand" to={backTo}>{backLabel}</Link>
      </div>
    </form>
  );
}
