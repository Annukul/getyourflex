import { User } from "@supabase/supabase-js"
import { supabase } from "./supabase"

export const getLoggedInUserDetails = async () => {
  const {
    data: { user },
  } = await supabase.auth.getUser()

  return user as User
}

export const setUserSession = async ({
  access_token,
  refresh_token,
}: {
  access_token: string
  refresh_token: string
}) => {
  const { data, error } = await supabase.auth.setSession({
    access_token,
    refresh_token,
  })

  return { data, error }
}
