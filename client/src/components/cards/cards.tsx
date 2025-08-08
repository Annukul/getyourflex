import { Camera, Instagram, Video, ShoppingCart, Copy, Share, User } from "lucide-react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import React, { ElementType } from "react"
import { PostType } from "@/types/post-types"
import dayjs from "dayjs"
import { toast } from "react-toastify"
import { Link } from "react-router-dom"

const renderContentBadges = (post: PostType): { icon: ElementType; label: string }[] => {
  const { content_type, service_type, account_type } = post
  const badges = []

  if (content_type?.split(",").includes("video")) {
    badges.push({ icon: Video, label: "Video" })
  }
  if (content_type?.split(",").includes("image")) {
    badges.push({ icon: Camera, label: "Image" })
  }

  if (service_type === "story_mention") {
    badges.push({ icon: Instagram, label: "Story Mention" })
  }

  if (account_type === "male") {
    badges.push({ icon: User, label: "Male Account" })
  } else if (account_type === "female") {
    badges.push({ icon: User, label: "Female Account" })
  }

  return badges
}

interface CardComponentProps extends React.ComponentProps<typeof Card> {
  postData: PostType
}

export function CardComponent({ className, postData, ...props }: CardComponentProps) {
  const {
    created_at,
    title,
    description,
    price,
    // upi_id,
    // telegram_id,
    content_url,
    // status,
    order_id,
  } = postData

  const badges = renderContentBadges(postData)

  const copyFlexId = (text: string) => {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        toast.success(`Copied Flex Id: ${text?.toUpperCase()}`)
        console.log("Text copied to clipboard:", text)
      })
      .catch((err) => {
        toast.error(`Failed to Copy`)
        console.error("Failed to copy text to clipboard:", err)
      })
  }

  const shareFlex = (orderId: string) => {
    if (orderId) {
      const baseUrl = window.location.origin
      const url = `${baseUrl}/flex/${orderId}`

      if (navigator.share) {
        navigator
          .share({
            title: `Grab Your Flex Now! Order ID: ${orderId}`,
            text: `Check out this amazing Flex deal! Click to get yours before it’s gone. Order ID: ${orderId}`,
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
    <Card
      className={cn(
        "w-full mb-4 border hover:shadow-lg transition-shadow duration-200 flex flex-col",
        className
      )}
      {...props}
    >
      <CardContent className="p-0 flex-1 flex flex-col">
        <div className="relative bg-dark">
          <div className="flex justify-center bg-red w-full max-h-[350px] overflow-hidden">
            <img className=" object-cover rounded" src={content_url} alt={"Flex Image"} />
          </div>
          <div className="absolute right-0 left-0 top-0 bottom-0 bg-transparent">
            <p className="text-2xl font-bold whitespace-normal mt-[310px] opacity-[0.2]">
              Get Your Flex
            </p>
          </div>
        </div>
        <div className="p-3 flex-1 flex flex-col">
          <CardTitle className="text-sm whitespace-normal break-words">{title}</CardTitle>
          <CardDescription className="text-xs mt-1 whitespace-normal break-words">
            {description}
          </CardDescription>
          <div className="flex flex-row flex-wrap gap-1.5 mt-3">
            {badges.map((badge, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                <badge.icon className="w-4 h-4 mr-1 inline " /> {badge.label}
              </Badge>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-xl">₹{price}</span>
              <span className="text-sm text-gray-500 line-through">₹{parseInt(price) + 130}</span>
            </div>
            <div className="flex justify-center">
              <span
                className="w-full flex items-center gap-1 hover:cursor-pointer"
                onClick={() => {
                  copyFlexId(order_id)
                }}
              >
                <p className="text-sm font-semibold opacity-80">Flex ID:</p>
                <p className="text-sm font-medium">{order_id?.toUpperCase()}</p>

                <Copy className="h-[12px]" />
              </span>
              <div
                onClick={() => {
                  shareFlex(order_id)
                }}
              >
                <Share />
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3 mt-auto pt-4">
            <Link
              to={`https://t.me/getyourflex?text=${encodeURIComponent(
                `I would like to proceed with a purchase.\nFlex ID ${order_id.toUpperCase()}.\n${window.location.origin}/flex/${order_id}`
              )}`}
              target="_blank"
            >
              <Button size="sm" className="flex items-center gap-2 font-bold w-full border-primary text-primary" variant={"outline"}>
                <ShoppingCart className="w-4 h-4" />
                Buy Flex
              </Button>
            </Link>
            <span className="w-full flex items-center gap-1">
              <p className="text-xs font-semibold opacity-80">Posted on:</p>
              <p className="text-xs font-medium">{dayjs(created_at).format("MMM DD")}</p>
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function Cards({ posts }: { posts: PostType[] }) {
  const _posts = posts?.sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  )
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-4">
      {_posts?.map((post) => <CardComponent key={post.id} postData={post} />)}
    </div>
  )
}

export default Cards
