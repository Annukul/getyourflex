import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GoogleIcon } from "./icons/external"
import { Link } from "react-router"

export function LoginForm({
  className,
  handleLogin,
}: {
  handleLogin: () => void
  className?: string
}) {
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <Card className="bg-transparent border-none shadow-none">
        <CardHeader className="flex flex-col items-center gap-3">
          <CardTitle className="text-2xl">Login to sell flex</CardTitle>
          <CardDescription>Continue to your account with google</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-6">
          <Button variant="secondary" className="w-full" onClick={handleLogin}>
            <GoogleIcon size="lg" />
            Continue with Google
          </Button>
          <hr className="border-gray-200 w-[50%]" />
          <div className="flex items-center gap-1">
            <p className="text-sm">Are you an influencer?</p>
            <Link to="/inf/login" className="cursor-pointer hover:underline">
              <p className="text-sm">Sign in here</p>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export function InfluencerLoginForm({
  className,
  handleLogin,
}: {
  handleLogin: () => void
  className?: string
}) {
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <Card className="bg-transparent border-none shadow-none">
        <CardHeader className="flex flex-col items-center gap-3">
          <CardTitle className="text-2xl">Login as influencer</CardTitle>
          <CardDescription>Continue to your account with google</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-6">
          <Button variant="secondary" className="w-full" onClick={handleLogin}>
            <GoogleIcon size="lg" />
            Continue with Google
          </Button>
          <hr className="border-gray-200 w-[50%]" />
          <div className="flex items-center gap-1">
            <p className="text-sm">Looking to sell flex?</p>
            <Link to="/login" className="cursor-pointer hover:underline">
              <p className="text-sm">Sign in here to sell flex</p>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
