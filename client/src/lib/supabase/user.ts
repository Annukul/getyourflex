import { UpdateUserDetailsParamsType } from "@/types/user-types"
import { supabase } from "./supabase"

export const createUser = async (authId: string, userType: "user" | "influencer", name: string) => {
  const { data } = await supabase.from("user").insert({
    auth_id: authId,
    user_type: userType,
    name,
    onboarding_status: "pending",
  })

  return { data }
}

export const updateUser = async (authId: string, userDetails: UpdateUserDetailsParamsType) => {
  const { data } = await supabase.from("user").update(userDetails).eq("auth_id", authId)

  return { data }
}

export const getUserByAuthId = async (authId: string) => {
  const { data } = await supabase.from("user").select("*").eq("auth_id", authId).single()

  return { data }
}

export const getUserByUsername = async (username: string) => {
  const { data, error } = await supabase.from("user").select("*").eq("username", username).single()

  return { data, error }
}
