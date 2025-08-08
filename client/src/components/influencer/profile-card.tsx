import { ICONS } from "@/assets/icons"
import { UserDetailsType } from "@/types/user-types"
import { toast } from "react-toastify"

export const InfluencerProfileCard = ({ user }: { user: UserDetailsType }) => {
  const {
    name,
    username,
    // instagram_username,
    about,
    image_url,
  } = user

  const shareUserProfileLink = (username: string) => {
    if (username) {
      const baseUrl = window.location.origin
      const url = `${baseUrl}/inf/${username}`

      if (navigator.share) {
        navigator
          .share({
            title: "Check out this amazing Influencer profile!",
            text: "Check out this amazing Influencer profile! Click to get yours before the opportunity is gone.",
            url: url,
          })
          .then(() => {
            toast.success(`URL shared successfully: ${url}`)
          })
          .catch(() => {})
      } else {
        toast.error("Web Share API not supported in this browser")
      }
    } else {
      toast.error("Please enter a valid Order ID")
    }
  }

  return (
    <div className="">
      <div className="flex justify-end mb-[16px]">
        <div
          className="bg-[#a8dadc] h-[50px] w-[50px] rounded-full flex justify-center items-center border-[1px] border-[#353535] shadow-md cursor-pointer"
          onClick={() => shareUserProfileLink(username)}
        >
          <img src={ICONS.SHARE} className="w-[22px] h-[20px]" />
        </div>
      </div>
      <div className="flex justify-center">
        <div className="bg-[#a8dadc] h-[158px] w-[138px] rounded-[16px] border-[1px] border-[#353535] p-[2px] flex-shrink-0 mr-[8px] shadow-md">
          <img
            src={image_url!}
            alt="User Image"
            className="h-full w-full rounded-[16px] border-[1px] border-[#353535] object-cover"
          />
        </div>
        <div className="w-full relative flex flex-col">
          <p className="text-3xl font-semibold text-start leading-[36px] z-10">{name}</p>
          <div className="bg-[#a8dadc] h-full p-2 shadow-md">
            <p className="text-start text-sm line-clamp-5">{about}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
