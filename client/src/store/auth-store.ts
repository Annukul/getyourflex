import { User } from "@supabase/supabase-js"
import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"

export type AuthStoreType = {
  isUserLoggedIn: boolean
  accessToken: string | null
  userDetails: User | null
  updateLoginStatus: (status: boolean) => void
  updateAccessToken: (token: string) => void
  updateUserDetails: (details: User) => void
}

export const AuthStore = create<AuthStoreType>()(
  persist(
    (set) => ({
      isUserLoggedIn: false,
      accessToken: null,
      userDetails: null,
      updateLoginStatus: (status: boolean) => set({ isUserLoggedIn: status }),
      updateAccessToken: (token: string) => set({ accessToken: token }),
      updateUserDetails: (details: User) => set({ userDetails: details }),
    }),
    {
      name: "a0",
      storage: createJSONStorage(() => localStorage),
    }
  )
)
