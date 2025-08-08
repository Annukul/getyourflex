import { UserDetailsType } from "@/types/user-types"
import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"

export type UserStoreType = {
  user: UserDetailsType | null
  updateUser: (details: UserDetailsType) => void
}

export const useUserStore = create<UserStoreType>()(
  persist(
    (set) => ({
      user: null,
      updateUser: (details: UserDetailsType) => set({ user: details }),
    }),
    {
      name: "u0",
      storage: createJSONStorage(() => localStorage),
    }
  )
)
