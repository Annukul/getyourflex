export type ServiceType = {
  id: string
  created_at: string
  type: string
  name: string
  description: string
  meta: object
}

export type ServiceUserRelationType = {
  id: string
  influencer_id: string
  service_id: string
  created_at: string
}

export type UserServiceRelationType = {
  id: string
  influencer_id: string
  service_id: string
  created_at: string
}
