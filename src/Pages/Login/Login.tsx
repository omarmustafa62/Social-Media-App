import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { zodResolver } from "@hookform/resolvers/zod"
import { LoginSchema, type LoginSchemaType } from "../../schemas/auth.schema";
import axios from "axios";
import { AuthContext } from "../../Context/AuthContext";
import { Helmet } from "react-helmet";


export default function Login() {

  const navigate = useNavigate()
  const location = useLocation()
  const [apiError, setapiError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const { setUserLogin } = useContext(AuthContext)

  const form = useForm<LoginSchemaType>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver : zodResolver(LoginSchema),
    mode : "onTouched"
  });
  const {register , handleSubmit, formState} = form

  const [showPassword, setShowPassword] = useState(false)

  function handleLogin(values : LoginSchemaType) {
    setapiError(null)
    setIsLoading(true)
        //calling api
    axios.post(`https://route-posts.routemisr.com/users/signin`, values)
    .then((res) => {
      if (res.data.success) {
        localStorage.setItem("userToken", res.data.data.token)
        setUserLogin(res.data.data.token)
        navigate("/")
      } else {
        setapiError(res.data.message ?? "Login failed, please try again")
      }
    })
    .catch((err) => {
      setapiError(err.response?.data?.message ?? "Something went wrong, please try again")
    })
    .finally(() => {
      setIsLoading(false)
    })
  }


  return (
    <>
    <Helmet>
      <title>Sign in | Flux</title>
      <meta name="description" content="Sign in to Flux to share and discover posts." />
    </Helmet>
    <div className="min-h-[calc(100vh-4rem)] w-full bg-gradient-to-br from-cyan-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 flex items-start justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100">
            Welcome back to{" "}
            <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
              Flux
            </span>
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Sign in to continue sharing your moments
          </p>
        </div>

        <div className="relative rounded-2xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/70 dark:border-slate-800 shadow-xl shadow-slate-200/40 dark:shadow-slate-950/60 overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent"></div>
          <div className="p-6 sm:p-8">
            {/* CHANGE: show a success message when the user arrives here right after registering */}
            {location.state?.registered && (
              <p className="mb-6 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3 text-sm font-medium text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400">
                Account created successfully. Please sign in.
              </p>
            )}

            {/* CHANGE: onSubmit now calls handleLogin */}
            <form onSubmit={handleSubmit(handleLogin)} noValidate className="max-w-md mx-auto space-y-6">
              <div className="relative z-0 w-full group">
                <input
                {...register("email")}
                  type="email"
                  id="email"
                  autoComplete="email"
                  className="peer block w-full appearance-none border-0 border-b-2 border-slate-200 bg-transparent px-0 py-2.5 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none focus:ring-0 dark:border-slate-700 dark:text-slate-100 dark:focus:border-cyan-400"
                  placeholder=" "
                />
                <label
                  htmlFor="email"
                  className="absolute top-3 -z-10 origin-[0] -translate-y-6 scale-75 text-sm text-slate-500 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:start-0 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-cyan-600 dark:text-slate-400 dark:peer-focus:text-cyan-400 rtl:peer-focus:left-auto rtl:peer-focus:translate-x-1/4"
                >
                  Enter Your Email
                </label>
                {formState.errors.email?.message && (formState.touchedFields.email || formState.isSubmitted) && (<p className="text-red-600 font-bold text-xs">{formState.errors.email?.message}</p>)}
              </div>

              <div className="relative z-0 w-full group">
                <input
                {...register("password")}
                  type={showPassword ? "text" : "password"}
                  id="password"
                  autoComplete="current-password"
                  className="peer block w-full appearance-none border-0 border-b-2 border-slate-200 bg-transparent px-0 py-2.5 pr-10 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none focus:ring-0 dark:border-slate-700 dark:text-slate-100 dark:focus:border-cyan-400"
                  placeholder=" "
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute end-0 top-0 flex h-[42px] w-10 cursor-pointer items-center justify-center text-slate-400 transition-colors hover:text-cyan-600 focus:outline-none dark:text-slate-500 dark:hover:text-cyan-400"
                >
                  {showPassword ? <FiEyeOff className="h-5 w-5" /> : <FiEye className="h-5 w-5" />}
                </button>
                <label
                  htmlFor="password"
                  className="absolute top-3 -z-10 origin-[0] -translate-y-6 scale-75 text-sm text-slate-500 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:start-0 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-cyan-600 dark:text-slate-400 dark:peer-focus:text-cyan-400 rtl:peer-focus:left-auto rtl:peer-focus:translate-x-1/4"
                >
                  Enter Your Password
                </label>
                {formState.errors.password?.message && (formState.touchedFields.password || formState.isSubmitted) && (<p className="text-red-600 font-bold text-xs">{formState.errors.password?.message}</p>)}
              </div>

              {apiError && (
                <p className="rounded-xl border border-red-500/20 bg-red-500/5 p-3 text-sm font-medium text-red-600 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-400">
                  {apiError}
                </p>
              )}

              <button
              disabled={isLoading}
                type="submit"
                className="w-full cursor-pointer rounded-xl bg-gradient-to-r disabled:bg-none disabled:bg-slate-400 disabled:text-slate-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:scale-100 from-cyan-500 to-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-cyan-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-cyan-500/30 hover:scale-[1.01] active:scale-[0.99] focus:outline-none focus:ring-4 focus:ring-cyan-500/10 dark:shadow-cyan-500/10"
              >
                {isLoading ? "Signing in..." : "Sign in"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-medium bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent hover:opacity-90 transition-opacity"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
