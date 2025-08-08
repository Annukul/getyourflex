import { Helmet } from "react-helmet"
import { CardComponent } from "@/components/cards/cards"
import { ThemeProvider, useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import { Sun, Moon, PhoneCall, LogOut } from "lucide-react"
import logo from "../assets/logo.png"
import { Link } from "react-router-dom"
import { AuthStore } from "@/store/auth-store"
import { useEffect, useState } from "react"
import { getFlexByOrderId } from "@/lib/supabase/flex"
import { SellFlexDrawer } from "@/components/sell-flex-drawer"
import { toast } from "react-toastify"
import { PostType } from "@/types/post-types"
import { getLoggedInUserDetails } from "@/lib/supabase/auth"

function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      className="text-white dark:text-white"
    >
      <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}

function Navbar({
  isUserLoggedIn,
  refetchPosts,
}: {
  isUserLoggedIn: boolean
  refetchPosts: () => void
}) {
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
    <nav className="border-b-[1px] sticky top-0 bg-background z-50 backdrop-blur-sm w-full">
      <div className="flex flex-col w-full">
        <div className="max-w-md mx-auto sm:max-w-2xl px-4 pt-4 pb-1 flex justify-between items-center w-full">
          <Link to={"/"}>
            <img
              src={logo}
              alt="Get Your Flex Logo"
              className="h-12 w-24 hover:opacity-90 transition-opacity"
            />
          </Link>

          <div className="flex items-center gap-4">
            {isUserLoggedIn ? (
              <div className="flex items-center">
                <SellFlexDrawer refetchPosts={refetchPosts} />
                <Button className="ml-2" onClick={logout}>
                  <LogOut />
                </Button>
              </div>
            ) : (
              <Link to="/login">
                <Button
                  variant="default"
                  className="font-semibold bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white shadow-sm"
                >
                  Login to Sell Flex
                </Button>
              </Link>
            )}
          </div>
        </div>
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
      </div>
    </nav>
  )
}

function Flex() {
  const isUserLoggedIn = AuthStore.getState().isUserLoggedIn
  const [post, setPost] = useState<null | PostType>(null)

  useEffect(() => {
    getLoggedInUserDetails()
  }, [])

  const refetchPosts = () => {
    const url = window.location.pathname
    const parts = url.split("/")
    const orderId = parts[parts.length - 1]

    getFlexByOrderId(orderId).then(({ data }) => {
      console.log(data)
      setPost(data?.[0])
    })
  }

  useEffect(() => {
    refetchPosts()
  }, [])

  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Navbar isUserLoggedIn={isUserLoggedIn} refetchPosts={refetchPosts} />
      <Helmet>
        <title>{post ? `Flex: ${post.title}` : "Get Your Flex"}</title>
        <meta name="description" content={post ? `${post.description}` : ""} />
        <meta property="og:title" content={post ? `Flex: ${post.title}` : "Get Your Flex"} />
        <meta property="og:description" content={post ? `${post.description}` : ""} />
        <meta property="og:image" content={post ? post?.content_url : ""} />
      </Helmet>

      <div className="px-[32px]">
        <div className="max-w-md mx-auto sm:max-w-2xl py-8 h-screen overflow-scroll hide-scrollbar">
          {!post ? (
            <div className="flex items-center justify-center">
              <div className="text-center">
                <p className="text-2xl font-semibold text-gray-700 opacity-80 mb-4 animate-pulse">
                  Fetching Flex...
                </p>
                <p className="text-lg text-gray-600">Please wait while we prepare your Flex.</p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-4">
              <CardComponent postData={post} />
            </div>
          )}
        </div>
        <footer className="border-t py-4 mt-8">
          <div className="max-w-md mx-auto sm:max-w-2xl px-4">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-500">
                © {new Date().getFullYear()} getyourflex.store. All rights reserved.
              </div>
              <div>
                <ThemeToggle />
              </div>
            </div>
          </div>
        </footer>
      </div>
    </ThemeProvider>
  )
}

export default Flex
