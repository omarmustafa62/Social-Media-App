import axios from "axios";
import { useState, useContext } from "react";
import { FiEye, FiEyeOff, FiLock } from "react-icons/fi";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { ThreeCircles } from "react-loader-spinner";
import { AuthContext } from "../../Context/AuthContext";

export default function ChangePassword() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [validationError, setValidationError] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);
  const { userLogin, setUserLogin } = useContext(AuthContext);

  function sendChangePasswordRequest() {
    return axios.patch(
      "https://route-posts.routemisr.com/users/change-password",
      {
        password: currentPassword,
        newPassword: newPassword,
      },
      {
        headers: {
          Authorization: `Bearer ${userLogin}`,
        },
      },
    );
  }

  const { mutate, isPending } = useMutation({
    mutationFn: sendChangePasswordRequest,
    onSuccess: (res) => {
      const newToken = res.data.data.token;
      localStorage.setItem("userToken", newToken);
      setUserLogin(newToken);
      toast.success(res.data.message);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
    },
    onError: () => {
      toast.error("Something is wrong with Your Password");
    },
    onSettled: () => {},
  });

  function handleChangePassword() {
    setValidationError("");

    if (newPassword !== confirmNewPassword) {
      setValidationError("New password and confirmation do not match.");
      return;
    }

    mutate();
  }

  return (
    <section className="mt-6 overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-lg shadow-slate-200/30 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/30">
      <div className="border-b border-slate-100 px-5 py-5 dark:border-slate-800 sm:px-7">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700 dark:bg-cyan-950/60 dark:text-cyan-400">
            <FiLock aria-hidden="true" className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Change password
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Choose a strong password to keep your account secure.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-5 px-5 py-6 sm:px-7">
        <div>
          <label
            className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200"
            htmlFor="current-password"
          >
            Current password
          </label>
          <div className="relative">
            <input
              autoComplete="current-password"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pe-12 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:bg-slate-800"
              id="current-password"
              placeholder="Enter your current password"
              type={showCurrentPassword ? "text" : "password"}
              value={currentPassword}
              onChange={(event) => setCurrentPassword(event.target.value)}
            />
            <button
              aria-label={
                showCurrentPassword ? "Hide password" : "Show password"
              }
              className="absolute inset-y-0 end-3 flex cursor-pointer items-center text-slate-500 transition hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100"
              onClick={() => setShowCurrentPassword((show) => !show)}
              type="button"
            >
              {showCurrentPassword ? (
                <FiEyeOff
                  aria-hidden="true"
                  className="h-5 w-5"
                />
              ) : (
                <FiEye aria-hidden="true" className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        <div>
          <label
            className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200"
            htmlFor="new-password"
          >
            New password
          </label>
          <div className="relative">
            <input
              autoComplete="new-password"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pe-12 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:bg-slate-800"
              id="new-password"
              placeholder="Enter a new password"
              type={showNewPassword ? "text" : "password"}
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
            />
            <button
              aria-label={showNewPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 end-3 flex cursor-pointer items-center text-slate-500 transition hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100"
              onClick={() => setShowNewPassword((show) => !show)}
              type="button"
            >
              {showNewPassword ? (
                <FiEyeOff
                  aria-hidden="true"
                  className="h-5 w-5"
                />
              ) : (
                <FiEye aria-hidden="true" className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        <div>
          <label
            className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200"
            htmlFor="confirm-new-password"
          >
            Confirm new password
          </label>
          <div className="relative">
            <input
              autoComplete="new-password"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pe-12 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:bg-slate-800"
              id="confirm-new-password"
              placeholder="Re-enter your new password"
              type={showConfirmNewPassword ? "text" : "password"}
              value={confirmNewPassword}
              onChange={(event) => setConfirmNewPassword(event.target.value)}
            />
            <button
              aria-label={
                showConfirmNewPassword ? "Hide password" : "Show password"
              }
              className="absolute inset-y-0 end-3 flex cursor-pointer items-center text-slate-500 transition hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100"
              onClick={() => setShowConfirmNewPassword((show) => !show)}
              type="button"
            >
              {showConfirmNewPassword ? (
                <FiEyeOff
                  aria-hidden="true"
                  className="h-5 w-5"
                />
              ) : (
                <FiEye aria-hidden="true" className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {validationError && (
          <p className="mt-2 text-sm font-medium text-rose-600">
            {validationError}
          </p>
        )}
      </div>

      <footer className="flex justify-end border-t border-slate-100 bg-slate-50/80 px-5 py-4 dark:border-slate-800 dark:bg-slate-900 sm:px-7">
        <button
          disabled={isPending}
          className="cursor-pointer disabled:cursor-not-allowed disabled:bg-slate-300 dark:disabled:bg-slate-700 rounded-xl bg-cyan-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-600/20 transition hover:bg-cyan-700 focus:outline-none focus:ring-4 focus:ring-cyan-500/25 dark:bg-cyan-500 dark:hover:bg-cyan-400"
          type="button"
          onClick={handleChangePassword}
        >
          {isPending ? (
            <ThreeCircles color="currentColor" height={16} width={16} />
          ) : (
            `Update password`
          )}
        </button>
      </footer>
    </section>
  );
}
