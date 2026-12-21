import { createContext, type Dispatch, type SetStateAction } from "react";

type AuthContextType = {
  userLogin: string | null;
  setUserLogin: Dispatch<SetStateAction<string | null>>;
  userId: string;
};

export const AuthContext = createContext<AuthContextType>({
  userLogin: null,
  setUserLogin: () => {},
  userId: "",
});
