import { AuthStore } from "@/store/auth-store"
import { getLoggedInUserDetails, setUserSession } from "@/lib/supabase/auth"
import { useEffect } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { getUserByAuthId, createUser } from "@/lib/supabase/user"
import { useUserStore } from "@/store/user-store"

export default function InfluencerAuthCallback() {
  const authStore = AuthStore.getState()
  const updateUser = useUserStore().updateUser

  const location = useLocation()
  const navigate = useNavigate()

  const str = location.hash.split("#")
  const search = new URLSearchParams(str[1])
  //   access_token
  //   expires_at
  //   expires_in
  //   provider_refresh_token
  //   refresh_token
  //   token_type=bearer

  useEffect(() => {
    const fetchData = async () => {
      if (!authStore.accessToken) {
        const access_token = search.get("access_token") || ""
        const refresh_token = search.get("refresh_token") || ""

        const { data } = await setUserSession({ access_token, refresh_token })

        if (data) {
          const user = await getLoggedInUserDetails()

          authStore.updateAccessToken(access_token)
          authStore.updateLoginStatus(true)
          authStore.updateUserDetails(user)

          const { data: userDetails } = await getUserByAuthId(user.id)

          if (userDetails) {
            if (userDetails.user_type === "user") {
              updateUser(userDetails)
              navigate("/")
            }

            updateUser(userDetails)
            if (userDetails.onboarding_status === "pending") {
              navigate("/inf/onboarding")
            } else {
              navigate(`/inf/${userDetails.username}`)
            }
          } else {
            await createUser(user.id, "influencer", user.user_metadata.name)
            const { data: userDetails } = await getUserByAuthId(user.id)

            updateUser(userDetails)

            navigate("/inf/onboarding")
          }
        }
      } else {
        navigate("/")
      }
    }
    fetchData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <p>Logging in...</p>
      </div>
    </div>
  )
}
