export type UpdateUserDetailsParamsType = {
  name: string
  username: string
  about: string
  instagram_username: string
  image_url: string | null
  onboarding_status: "pending" | "completed"
}

export type UserDetailsType = {
  id: string
  auth_id: string
  user_type: "user" | "influencer"
  name: string
  username: string
  about: string
  instagram_username: string
  created_at: string
  updated_at: string
  image_url: string | null
  onboarding_status: "pending" | "completed"
}
