import { Button } from "@/components/ui/button"
import { UserDetailsType } from "@/types/user-types"
import { Dispatch, SetStateAction, useEffect, useState } from "react"
import { Services } from "./services"
import { Links } from "./links"
import { InfluencerProfileCard } from "./profile-card"
import { listUserLinks } from "@/lib/supabase/link"
import { getServiceByUserIdServiceId, getServicesByIds } from "@/lib/supabase/service"
import { UserLinkTypes } from "@/types/link-types"
import { ServiceType } from "@/types/service-types"
import { CopyCheck } from "lucide-react"
import { toast } from "react-toastify"

export const Influencer = ({
  user,
  setIsDrawerOpen,
  loggedInUser,
  usernameFromUrl
}: {
  user: UserDetailsType
  loggedInUser: UserDetailsType
  usernameFromUrl: string
  setIsDrawerOpen: Dispatch<SetStateAction<boolean>>
}) => {
  const [userServices, setUserServices] = useState<ServiceType[]>([])
  const [userLinks, setUserLinks] = useState<UserLinkTypes[]>([])
  const [servicesLoading, setServicesLoading] = useState(true)

  useEffect(() => {
    const fetchServices = async () => {
      setServicesLoading(true)
      const { data: _data } = await getServiceByUserIdServiceId(user.id)

      const allServiceIds = _data.map((service) => service.service_id)

      const { data: services } = await getServicesByIds(allServiceIds)
      setUserServices(services)

      const { data: links } = await listUserLinks(user.id)
      setUserLinks(links)
      setServicesLoading(false)
    }

    fetchServices()
  }, [user.id])

  const copyProfileLink = async (username: string) => {
    if (username) {
      const baseUrl = window.location.origin
      const url = `${baseUrl}/inf/${username}`

      try {
        await navigator.clipboard.writeText(url)
        toast.success("Profile link copied to clipboard!")
      } catch (err) {
        console.error("Failed to copy link to clipboard", err)
        toast.error("Failed to copy link to clipboard")
      }
    } else {
      toast.error("Please enter a valid username")
    }
  }
  return (
    <>
      {user.onboarding_status === "pending" ? (
        <div className="py-10 flex flex-col items-center gap-6 w-full">
          <p className="text-lg">Some details are missing from your profile!</p>
          <Button className="w-fit" onClick={() => setIsDrawerOpen(true)}>
            Complete your profile
          </Button>
        </div>
      ) : (
        <div className="w-screen md:max-w-xl h-full bg-white">
          {loggedInUser?.username == usernameFromUrl && (
            <div className="bg-white p-4 mx-4 rounded-lg shadow-md border border-gray-200" onClick={() => copyProfileLink(loggedInUser.username)}>
              <p className="text-sm text-gray-600 mb-2 text-center">Copy this link to add in your instagram bio</p>
              <div className="flex items-center justify-center gap-2 bg-gray-50 p-3 rounded">
                <p className="text-sm text-gray-800 font-medium truncate text-center">{window.location.href}</p>
                <CopyCheck className="w-4 h-4 text-primary cursor-pointer hover:text-primary/80" />
              </div>
            </div>
          )}
          {loggedInUser?.username == usernameFromUrl && (
            <div className="bg-gradient-to-r from-primary/5 to-primary/10 backdrop-blur-sm p-6 mx-4 rounded-t-xl border-t border-x border-primary/20 mt-5 shadow-sm">
              <div className="flex items-center justify-center gap-3 mb-3">
                <p className="text-lg font-semibold text-primary/90 tracking-wide">Preview Mode</p>
              </div>
              <p className="text-sm text-gray-600 text-center leading-relaxed">This is how your profile appears to others</p>
            </div>
          )}
          <div className={`flex flex-col gap-8 h-full ${loggedInUser?.username == usernameFromUrl && "border-b border-x border-primary/20 mx-4 py-[16px] rounded-b-xl shadow-xl bg-white/95 backdrop-blur-md"}`}>
            <div className="px-[32px]">
              <InfluencerProfileCard user={user} />
            </div>
            <Services userServices={userServices} isLoading={servicesLoading} />
            {userLinks && userLinks.length > 0 && (
              <Links userLinks={userLinks} />
            )}
          </div>
          <footer className="flex justify-center items-center py-4 bg-white">
            <a
              href="https://www.getyourflex.store"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#353535] font-bold hover:text-[#a8dadc] transition-colors retro-link"
            >
              getyourflex.store
            </a>
          </footer>
        </div>
      )}
    </>
  )
}
