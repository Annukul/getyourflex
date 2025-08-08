import { getLinkClicksCount, updateLinkClicksCount } from "@/lib/supabase/link"
import { UserLinkTypes } from "@/types/link-types"
import { useEffect, useState } from "react"
import { linkColors } from "./mocks"
import { ExternalLink } from "lucide-react"

export const Links = ({ userLinks }: { userLinks: UserLinkTypes[] }) => {
  return (
    <div className="w-full px-6">
      <p className="text-start text-[22px] mb-[12px] mt-[16px] font-regular">My links</p>
      <div className="overflow-x-scroll scrollbar-hide bg-[#F4A8A8] rounded-[12px] border-[1px] border-[#353535] px-[12px] pb-[16px] scroll-hidden">
        {userLinks.map((link, index) => {
          return <LinkCta link={link} key={link.id} index={index} />
        })}
      </div>
    </div>
  )
}

const LinkCta = ({ link, index }: { link: UserLinkTypes; index: number }) => {
  const [clicksCount, setClicksCount] = useState(0)

  useEffect(() => {
    const fetchClicksCount = async (linkId: string) => {
      const { clicks_count } = await getLinkClicksCount(linkId)

      setClicksCount(clicks_count)
    }

    fetchClicksCount(link.id)
  }, [link.id])

  const handleUpdateClicks = async (linkid: string) => {
    await updateLinkClicksCount(linkid)
    setClicksCount((prev) => prev + 1)
  }

  return (
    <div
      className="bg-[#353535] rounded-[12px] h-[48px] w-full relative mt-[16px] group"
      onClick={() => {
        handleUpdateClicks(link.id)
        window.open(link.url, "_blank")
      }}
    >
      <span className="hidden">{clicksCount}</span>
      <div
        className="h-[48px] rounded-[12px] flex items-center justify-center gap-2 absolute right-[4px] left-0 bottom-[4px] shadow-lg cursor-pointer"
        style={{
          backgroundColor: linkColors[index],
        }}
      >
        <p className="text-[12px] font-medium">{link.name}</p>
        <ExternalLink className="w-3 h-3" />
      </div>
    </div>
  )
}
