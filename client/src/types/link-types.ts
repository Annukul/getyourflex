export type UserLinkTypes = {
  id: string
  created_at: string
  influencer_id: string
  name: string
  url: string
  type: string
  clicks_count: number
}

export type UserLinkPayloadType = {
  influencer_id: string
  name: string
  url: string
  type: string
}
