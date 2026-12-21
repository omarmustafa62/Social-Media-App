import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { zodResolver } from "@hookform/resolvers/zod"
import { RegisterSchema , type RegisterSchemaType } from "../../schemas/auth.schema";
import axios from "axios";
import { Helmet } from "react-helmet";





export default function Register() {

  const navigate = useNavigate()
  const [apiError, setapiError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const form = useForm<RegisterSchemaType>({
    defaultValues: {
      name: "",
      username: "",
      email: "",
      dateOfBirth: "",
      gender: "male",
      password: "",
      rePassword: "",
    },
    resolver : zodResolver(RegisterSchema),
    mode : "onChange"
  });
console.log(form);

const {register , handleSubmit, formState} = form

const [showPassword, setShowPassword] = useState(false)
const [showRePassword, setShowRePassword] = useState(false)


function handleRegister(values : RegisterSchemaType) {
    setapiError(null)
    setIsLoading(true)

    //calling api
    axios.post(`https://route-posts.routemisr.com/users/signup`, values)
    .then((res) => {
      if(res.data.success) {
        // CHANGE: pass a flag so the login page can show "Account created successfully"
        navigate("/login", { state: { registered: true } })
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
      <title>Create account | Flux</title>
      <meta name="description" content="Create a Flux account and join the community." />
    </Helmet>
    <div className="min-h-[calc(100vh-4rem)] w-full bg-gradient-to-br from-cyan-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 flex items-start justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100">
            Create your{" "}
            <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
              Flux
            </span>{" "}
            account
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Join the community and start sharing your moments
          </p>
        </div>

        <div className="relative rounded-2xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/70 dark:border-slate-800 shadow-xl shadow-slate-200/40 dark:shadow-slate-950/60 overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent"></div>
          <div className="p-6 sm:p-8">
            <form onSubmit={handleSubmit(handleRegister)} noValidate className="max-w-md mx-auto space-y-6">
              <div className="relative z-0 w-full group">
                <input
                {...register("name")}
                  type="text"
                  id="name"
                  className="peer block w-full appearance-none border-0 border-b-2 border-slate-200 bg-transparent px-0 py-2.5 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none focus:ring-0 dark:border-slate-700 dark:text-slate-100 dark:focus:border-cyan-400"
                  placeholder=" "
                />
                <label
                  htmlFor="name"
                  className="absolute top-3 -z-10 origin-[0] -translate-y-6 scale-75 text-sm text-slate-500 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:start-0 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-cyan-600 dark:text-slate-400 dark:peer-focus:text-cyan-400 rtl:peer-focus:left-auto rtl:peer-focus:translate-x-1/4"
                >
                  Enter Your Name
                </label>
                {formState.errors.name?.message && (formState.touchedFields.name || formState.isSubmitted) && (<p className="text-red-600 font-bold text-xs">{formState.errors.name?.message}</p>)}
              </div>
              <div className="relative z-0 w-full group">
                <input
                {...register("username")}
                  type="text"
                  id="username"
                  className="peer block w-full appearance-none border-0 border-b-2 border-slate-200 bg-transparent px-0 py-2.5 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none focus:ring-0 dark:border-slate-700 dark:text-slate-100 dark:focus:border-cyan-400"
                  placeholder=" "
                />
                <label
                  htmlFor="username"
                  className="absolute top-3 -z-10 origin-[0] -translate-y-6 scale-75 text-sm text-slate-500 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:start-0 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-cyan-600 dark:text-slate-400 dark:peer-focus:text-cyan-400 rtl:peer-focus:left-auto rtl:peer-focus:translate-x-1/4"
                >
                  Enter Your Username
                </label>
                {formState.errors.username?.message && (formState.touchedFields.username || formState.isSubmitted) && (<p className="text-red-600 font-bold text-xs">{formState.errors.username?.message}</p>)}
              </div>
              <div className="relative z-0 w-full group">
                <input
                {...register("email")}
                  type="email"
                  id="email"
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
                {...register("dateOfBirth")}
                  type="date"
                  id="dateOfBirth"
                  className="peer block w-full appearance-none border-0 border-b-2 border-slate-200 bg-transparent px-0 py-2.5 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none focus:ring-0 dark:border-slate-700 dark:text-slate-100 dark:focus:border-cyan-400"
                  placeholder=" "
                />
                <label
                  htmlFor="dateOfBirth"
                  className="absolute top-3 -z-10 origin-[0] -translate-y-6 scale-75 text-sm text-slate-500 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:start-0 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-cyan-600 dark:text-slate-400 dark:peer-focus:text-cyan-400 rtl:peer-focus:left-auto rtl:peer-focus:translate-x-1/4"
                >
                  Enter Your Birthday
                </label>
                {formState.errors.dateOfBirth?.message && (formState.touchedFields.dateOfBirth || formState.isSubmitted) && (<p className="text-red-600 font-bold text-xs">{formState.errors.dateOfBirth?.message}</p>)}
              </div>
              <div className="relative z-0 w-full group">
                <input
                {...register("password")}
                  type={showPassword ? "text" : "password"}
                  id="password"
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
              <div className="relative z-0 w-full group">
                <input
                {...register("rePassword")}
                  type={showRePassword ? "text" : "password"}
                  id="rePassword"
                  className="peer block w-full appearance-none border-0 border-b-2 border-slate-200 bg-transparent px-0 py-2.5 pr-10 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none focus:ring-0 dark:border-slate-700 dark:text-slate-100 dark:focus:border-cyan-400"
                  placeholder=" "
                />
                <button
                  type="button"
                  onClick={() => setShowRePassword((prev) => !prev)}
                  aria-label={showRePassword ? "Hide password" : "Show password"}
                  className="absolute end-0 top-0 flex h-[42px] w-10 cursor-pointer items-center justify-center text-slate-400 transition-colors hover:text-cyan-600 focus:outline-none dark:text-slate-500 dark:hover:text-cyan-400"
                >
                  {showRePassword ? <FiEyeOff className="h-5 w-5" /> : <FiEye className="h-5 w-5" />}
                </button>
                <label
                  htmlFor="rePassword"
                  className="absolute top-3 -z-10 origin-[0] -translate-y-6 scale-75 text-sm text-slate-500 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:start-0 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-cyan-600 dark:text-slate-400 dark:peer-focus:text-cyan-400 rtl:peer-focus:left-auto rtl:peer-focus:translate-x-1/4"
                >
                  Enter Your Confirm Password
                </label>
                {formState.errors.rePassword?.message && (formState.touchedFields.rePassword || formState.isSubmitted) && (<p className="text-red-600 font-bold text-xs">{formState.errors.rePassword?.message}</p>)}
              </div>
              <div className="flex items-center gap-6 pt-2">
                <div className="flex items-center">
                  <input
                {...register("gender")}
                    id="option-1"
                    type="radio"
                    defaultValue="male"
                    className="h-4 w-4 border-slate-300 text-cyan-600 focus:ring-cyan-500 dark:border-slate-600 dark:bg-slate-900 dark:checked:border-cyan-400 dark:focus:ring-cyan-400"
                    defaultChecked
                  />
                  <label
                    htmlFor="option-1"
                    className="ms-2 select-none text-sm font-medium text-slate-700 dark:text-slate-200"
                  >
                    Male
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                {...register("gender")}
                    id="option-2"
                    type="radio"
                    defaultValue="female"
                    className="h-4 w-4 border-slate-300 text-cyan-600 focus:ring-cyan-500 dark:border-slate-600 dark:bg-slate-900 dark:checked:border-cyan-400 dark:focus:ring-cyan-400"
                  />
                  <label
                    htmlFor="option-2"
                    className="ms-2 select-none text-sm font-medium text-slate-700 dark:text-slate-200"
                  >
                    Female
                  </label>
                </div>
                {formState.errors.gender?.message && (formState.touchedFields.gender || formState.isSubmitted) && (<p className="text-red-600 font-bold text-xs">{formState.errors.gender?.message}</p>)}
              </div>

              {apiError && (
                <p className="rounded-xl border border-red-500/20 bg-red-500/5 p-3 text-sm font-medium text-red-600 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-400">
                  {apiError}
                </p>
              )}

              <button
              disabled={isLoading}
                type="submit"
                className="w-full cursor-pointer rounded-xl bg-gradient-to-r disabled:bg-slate-700 disabled:text-slate-50 disabled:cursor-not-allowed from-cyan-500 to-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-cyan-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-cyan-500/30 hover:scale-[1.01] active:scale-[0.99] focus:outline-none focus:ring-4 focus:ring-cyan-500/10 dark:shadow-cyan-500/10"
              >
                {isLoading ? "Loading..." : "Register"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-medium bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent hover:opacity-90 transition-opacity"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
