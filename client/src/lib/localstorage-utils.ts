import { AuthResponse } from "@supabase/supabase-js"

export const getUserDetails = (): AuthResponse | null => {
  const userDetails = localStorage.getItem("sb-bkoudaqipewgtrvrlayz-auth-token")
  return userDetails ? JSON.parse(userDetails) : null
}

export const getisLoggedIn = (): boolean => {
  const userDetails = localStorage.getItem("sb-bkoudaqipewgtrvrlayz-auth-token")
  return userDetails ? true : false
}
