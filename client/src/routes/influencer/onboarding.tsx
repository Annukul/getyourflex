import { getUserByAuthId } from "@/lib/supabase/user"
import { AuthStore } from "@/store/auth-store"
import { useUserStore } from "@/store/user-store"
import { UserDetailsType } from "@/types/user-types"
import { useState, useEffect } from "react"
import { useNavigate } from "react-router"
import { Navbar } from "./influencer"
import { InfluencerOnboardingForm } from "@/components/influencer/onboarding-form"
import { listUserLinks } from "@/lib/supabase/link"
import {
  getServiceByUserIdServiceId,
  getServicesByIds,
  listAvailableServices,
} from "@/lib/supabase/service"
import { UserLinkTypes } from "@/types/link-types"
import { ServiceType } from "@/types/service-types"

export const InfluencerOnboarding = () => {
  const isUserLoggedIn = AuthStore.getState().isUserLoggedIn
  const user = useUserStore().user as UserDetailsType
  const updateUser = useUserStore().updateUser
  
  const [userServices, setUserServices] = useState<ServiceType[]>([])
  const [userLinks, setUserLinks] = useState<UserLinkTypes[]>([])
  const [availableServices, setAvailableServices] = useState<ServiceType[]>([])

  const navigate = useNavigate()

  useEffect(() => {
    if (!isUserLoggedIn) {
      navigate("/login")
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isUserLoggedIn])

  useEffect(() => {
    const fetchAndSetUserDetails = async () => {
      const { data: userDetails } = await getUserByAuthId(user.auth_id)
      if (userDetails) {
        updateUser(userDetails)
      }
    }
    fetchAndSetUserDetails()
  }, [user.auth_id, updateUser])

  useEffect(() => {
    const fetchServices = async () => {
      const { data } = await listAvailableServices()

      setAvailableServices(data)

      const { data: _data } = await getServiceByUserIdServiceId(user.id)

      const allServiceIds = _data.map((service) => service.service_id)

      const { data: services } = await getServicesByIds(allServiceIds)
      setUserServices(services)

      const { data: links } = await listUserLinks(user.id)
      setUserLinks(links)
    }

    fetchServices()
  }, [user.id])

  return (
    <div className="w-screen md:max-w-xl">
      {/* <Navbar
        user={user!}
        isDrawerOpen={isDrawerOpen}
        setIsDrawerOpen={setIsDrawerOpen}
        isUserLoggedIn={isUserLoggedIn}
        refetchPosts={() => {}}
      /> */}

      <InfluencerOnboardingForm
        user={user!}
        availableServices={availableServices}
        userServices={userServices}
        userLinks={userLinks}
      />
    </div>
  )
}
