import { UserLinkPayloadType, UserLinkTypes } from "@/types/link-types"
import { supabase } from "./supabase"

export const listUserLinks = async (userId: string) => {
  const { data } = await supabase.from("link").select("*").eq("influencer_id", userId)

  return { data } as { data: UserLinkTypes[] }
}

export const createUserLink = async (links: UserLinkPayloadType[]) => {
  const { data, error } = await supabase.from("link").insert(links)

  return { data, error }
}

export const getLinkClicksCount = async (linkId: string) => {
  const { data } = await supabase.from("link").select("clicks_count").eq("id", linkId).single()

  return data as { clicks_count: number }
}

export const updateLinkClicksCount = async (linkId: string) => {
  const currentClicks = await getLinkClicksCount(linkId)
  const newClicks = currentClicks.clicks_count + 1

  const { data } = await supabase.from("link").update({ clicks_count: newClicks }).eq("id", linkId)

  return data
}
