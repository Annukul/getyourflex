import { Dispatch, SetStateAction, useEffect, useState } from "react"
import { Button } from "./ui/button"
import { Drawer, DrawerContent, DrawerTrigger } from "./ui/drawer"
import LinkProfileForm from "./link-profile-form/link-profile-form"
import { useUserStore } from "@/store/user-store"
import { UserDetailsType } from "@/types/user-types"
import { ServiceType, UserServiceRelationType } from "@/types/service-types"
import {
  getServiceByUserIdServiceId,
  getServicesByIds,
  listAvailableServices,
} from "@/lib/supabase/service"
import { UserLinkTypes } from "@/types/link-types"
import { listUserLinks } from "@/lib/supabase/link"

export const LinkProfileDrawer = ({
  refetchPosts,
  isDrawerOpen,
  setIsDrawerOpen,
}: {
  refetchPosts: () => void
  isDrawerOpen: boolean
  setIsDrawerOpen: Dispatch<SetStateAction<boolean>>
}) => {
  const user = useUserStore().user as UserDetailsType

  const [availableServices, setAvailableServices] = useState<ServiceType[]>([])
  const [userServices, setUserServices] = useState<ServiceType[]>([])
  const [userLinks, setUserLinks] = useState<UserLinkTypes[]>([])
  const [userServiceRelations, setUserServiceRelations] = useState<UserServiceRelationType[]>([])

  useEffect(() => {
    const fetchServices = async () => {
      const { data } = await listAvailableServices()

      setAvailableServices(data)

      const { data: _data } = await getServiceByUserIdServiceId(user.id)
      setUserServiceRelations(_data)

      const allServiceIds = _data.map((service) => service.service_id)

      const { data: services } = await getServicesByIds(allServiceIds)
      setUserServices(services)

      const { data: links } = await listUserLinks(user.id)
      setUserLinks(links)
    }

    fetchServices()
  }, [user.id])

  return (
    <Drawer open={isDrawerOpen} onClose={() => setIsDrawerOpen(false)}>
      <DrawerTrigger asChild>
        <Button
          onClick={() => setIsDrawerOpen(true)}
          variant="default"
          className="font-semibold bg-gradient-to-r from-primary to-primary/80 hover:from-primary/80 hover:to-primary/90 text-white shadow-sm"
        >
          Edit
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-2xl">
          <LinkProfileForm
            setIsDrawerOpen={setIsDrawerOpen}
            refetchPosts={refetchPosts}
            user={user}
            availableServices={availableServices}
            userServices={userServices}
            userLinks={userLinks}
            userServiceRelations={userServiceRelations}
          />
        </div>
      </DrawerContent>
    </Drawer>
  )
}
