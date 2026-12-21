import * as zod from "zod";
// CHANGE: removed the unused `import type { TypeOf } from "zod/v3"` line (it was breaking tsc)




export const RegisterSchema = zod
.object({
  name : zod.string().nonempty("name is required").min(3, "min length is 3 chars").max(20, "max length is 20 chars"),
  username : zod.string().regex(/^[a-zA-Z0-9_-]{3,16}$/, "Username must be 3–16 characters and contain only letters, numbers, underscores (_) or hyphens (-)."),
  email : zod.email().nonempty("email is required").regex(/^[\w.-]+@([\w-]+\.)+[\w-]{2,4}$/, "invalid email"),
  dateOfBirth : zod.string().nonempty("date is required").refine((dateOfBirthValue) => {
    const userDate = new Date(dateOfBirthValue).getFullYear()
                    const nowDate = new Date().getFullYear()
                    return nowDate - userDate > 10 ? true : false
                    } , "Age should be more than 10 years old"),
  gender : zod.enum(["male" , "female"]),
  password : zod.string().nonempty("password is required").regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character (#?!@$%^&*-)."),
  rePassword : zod.string().nonempty("confirm password is required")
}).refine((obj) => {
  if (obj.password === obj.rePassword) {
    return true
  } else {
    return false
  }

} , {
  path : ["rePassword"],
  error : "password and repassword not match"
})  

export type RegisterSchemaType = zod.infer<typeof RegisterSchema>

export const LoginSchema = zod.object({
email : zod.string().min(1, "email is required").pipe(zod.email("invalid email")),
password : zod.string().min(1, "password is required")
})

export type LoginSchemaType = zod.infer<typeof LoginSchema>