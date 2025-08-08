import logo from "../../assets/logo.png"
import { Link, useParams } from "react-router"
import { toast } from "react-toastify"
import { Button } from "@/components/ui/button"
import { Loader, LogOut, PhoneCall, UserX } from "lucide-react"
import { LinkProfileDrawer } from "@/components/link-profile-drawer"
import { AuthStore } from "@/store/auth-store"
import { Dispatch, SetStateAction, useEffect, useState } from "react"
import { useUserStore } from "@/store/user-store"
import { UserDetailsType } from "@/types/user-types"
import { getUserByUsername } from "@/lib/supabase/user"
import { Influencer } from "@/components/influencer/Influencer"

export const Navbar = ({
  isUserLoggedIn,
  isDrawerOpen,
  setIsDrawerOpen,
  usernameFromUrl,
  loggedInUser,
}: {
  isUserLoggedIn: boolean
  loggedInUser: UserDetailsType
  isDrawerOpen: boolean
  setIsDrawerOpen: Dispatch<SetStateAction<boolean>>
  refetchPosts: () => void
  usernameFromUrl: string
}) => {
  const logout = () => {
    try {
      localStorage.removeItem("a0")
      toast.success("User signed out successfully")
      window.location.reload()
      console.log("User signed out successfully")
    } catch (err) {
      console.error("Unexpected error during logout:", err)
    }
  }

  return (
    <nav className="border-b-[1px] sticky top-0 z-50 backdrop-blur-sm w-full">
      <div className="flex flex-col w-full">
        <div className="px-4 pt-4 pb-1 flex justify-between items-center w-full">
          <Link to={"/"}>
            <img
              src={logo}
              alt="Get Your Flex Logo"
              className="h-12 w-24 hover:opacity-90 transition-opacity"
            />
          </Link>
          <div className="flex items-center gap-4">
            {isUserLoggedIn && loggedInUser?.username === usernameFromUrl ? (
              <div className="flex items-center">
                <LinkProfileDrawer
                  isDrawerOpen={isDrawerOpen}
                  setIsDrawerOpen={setIsDrawerOpen}
                  refetchPosts={() => {}}
                />
                <Button className="ml-2" onClick={logout} variant="outline">
                  <LogOut />
                </Button>
              </div>
            ) : (
              <>
                {isUserLoggedIn ? (
                  <Link to={`/inf/${loggedInUser?.username}`}>
                    <Button>My Profile</Button>
                  </Link>
                ) : (
                  <span className="flex items-center flex-col">
                    <p className="text-sm">Join as an influencer?</p>
                    <Link
                      to="/inf/login"
                      className="text-sm text-blue-700 hover:text-foreground transition-colors"
                    >
                      Signup here
                    </Link>
                  </span>
                )}
              </>
            )}
          </div>
        </div>
        {isUserLoggedIn && loggedInUser?.username === usernameFromUrl && (
          <div className="w-full">
            <div className="max-w-md mx-auto sm:max-w-2xl px-4">
              <a
                href="https://t.me/getyourflex"
                target="_blank"
                rel="noopener noreferrer"
                className="pb-2 w-full inline-flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Need help? Connect with support</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export const InfluencerPage = () => {
  const isUserLoggedIn = AuthStore.getState().isUserLoggedIn
  const loggedInUser = useUserStore().user as UserDetailsType
  const { username } = useParams<{ username: string }>()
  const [user, setUser] = useState<UserDetailsType | null>(null)

  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    console.log(username, "username")
    const fetchAndSetUserDetails = async () => {
      if (!username) return
      setLoading(true)
      const { data: userDetails, error } = await getUserByUsername(username)
      if (error) {
        setUser(null)
        setLoading(false)
        return
      }
      if (userDetails) {
        setUser(userDetails)
        setIsDrawerOpen(userDetails?.onboarding_status == "pending")
      }
      setLoading(false)
    }

    fetchAndSetUserDetails()
  }, [username])

  return (
    <div className="w-screen md:max-w-xl flex flex-col gap-8 bg-white">
      <Navbar
        isDrawerOpen={isDrawerOpen}
        setIsDrawerOpen={setIsDrawerOpen}
        isUserLoggedIn={isUserLoggedIn}
        refetchPosts={() => {}}
        usernameFromUrl={username!}
        loggedInUser={loggedInUser}
      />

      {loading || !user ? (
        <div className="py-10 flex flex-col items-center justify-center">
          {!user && !loading ? (
            <div className="flex flex-col items-center gap-4">
              <div className="w-32 h-32 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center">
                <UserX className="w-16 h-16 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">User Not Found</h2>
              <p className="text-gray-600 text-center max-w-sm">
                The profile you're looking for doesn't exist or may have been removed.
              </p>
            </div>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <Loader className="animate-spin" />
              <p>Loading profile...</p>
            </span>
          )}
        </div>
      ) : (
        <Influencer
          setIsDrawerOpen={setIsDrawerOpen}
          user={user!}
          loggedInUser={loggedInUser}
          usernameFromUrl={username!}
        />
      )}
    </div>
  )
}
