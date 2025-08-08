import { ServiceType, ServiceUserRelationType } from "@/types/service-types"
import { supabase } from "./supabase"

export const listAvailableServices = async () => {
  const { data } = await supabase.from("service").select("*")

  return { data } as { data: ServiceType[] }
}

export const insertServiceUserRelations = async (
  relations: { influencerId: string; serviceId: string }[]
) => {
  const formattedRelations = relations.map((relation) => ({
    influencer_id: relation.influencerId,
    service_id: relation.serviceId,
  }))

  const { data, error } = await supabase.from("influencer_service").insert(formattedRelations)

  if (error) {
    throw new Error(`Error inserting records: ${error.message}`)
  }

  return { data }
}

export const getServiceByUserIdServiceId = async (userId: string) => {
  const { data } = await supabase.from("influencer_service").select("*").eq("influencer_id", userId)

  return { data } as { data: ServiceUserRelationType[] }
}

export const getServicesByIds = async (ids: string[]) => {
  const { data, error } = await supabase.from("service").select("*").in("id", ids)

  if (error) {
    throw new Error(`Error fetching services: ${error.message}`)
  }

  return { data } as { data: ServiceType[] }
}

export const deleteServiceUserRelations = async (influencerServiceIds: string[]) => {
  console.log({ influencerServiceIds })
  const { error } = await supabase
    .from("influencer_service")
    .delete()
    .in("id", influencerServiceIds)

  console.log({ error })

  if (error) {
    throw new Error(`Error deleting records: ${error.message}`)
  }
}
