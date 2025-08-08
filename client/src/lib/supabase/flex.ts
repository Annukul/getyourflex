import { User } from "@supabase/supabase-js"
import { supabase } from "./supabase"

export const listAllPosts = async () => {
  const { data, error } = await supabase.from("flex").select("*")

  return { data, error }
}

export const getFlexByMerchant = async (authId: string) => {
  const { data, error } = await supabase.from("flex").select("*").eq("auth_id", authId)

  return { data, error }
}

export const getFlexByOrderId = async (orderId: string) => {
  const { data, error } = await supabase.from("flex").select("*").eq("order_id", orderId)

  return { data, error }
}

export const createPost = async (
  post: {
    title: string
    description: string
    contentType: string
    serviceType: string
    accountType: string
    price: string
    upiId: string
    telegramId: string
    contentUrl: string
    status: string
    orderId: string
  },
  user: User
) => {
  const { data, error } = await supabase.from("flex").insert({
    title: post.title,
    description: post.description,
    content_type: post.contentType,
    service_type: post.serviceType,
    account_type: post.accountType,
    price: post.price,
    upi_id: post.upiId,
    telegram_id: post.telegramId,
    content_url: post.contentUrl,
    status: post.status,
    order_id: post.orderId,
    auth_id: user.id,
  })

  return { data, error }
}
