import { InfluencerLoginForm } from "@/components/login-form"
import { supabase } from "@/lib/supabase/supabase"

interface AuthError {
  user_agent: string
  error: string
  error_code: string
  platform: string
  browser: string
}

export default function InfluencerLoginPage() {
  const signInWithGoogle = async () => {
    try {
      await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          queryParams: {
            access_type: "offline",
            prompt: "consent",
          },
          redirectTo: "https://app.getyourflex.store/inf/auth/callback",
        },
      })
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      const errorData = {
        user_agent: navigator.userAgent,
        error: error?.message,
        error_code: error.code,
        platform: navigator.platform,
        browser: getBrowserInfo(),
      } as AuthError

      await logError(errorData)
    }
  }

  // Helper to get browser info
  const getBrowserInfo = () => {
    const ua = navigator.userAgent
    const browsers = {
      chrome: /chrome/i.test(ua),
      safari: /safari/i.test(ua),
      firefox: /firefox/i.test(ua),
      edge: /edge/i.test(ua),
      ie: /msie|trident/i.test(ua),
    }
    return Object.keys(browsers).find((key) => browsers[key as keyof typeof browsers]) || "unknown"
  }

  const logError = async (errorData: AuthError) => {
    const { error } = await supabase.from("auth_errors").insert(errorData)

    if (error) console.error("Error logging failed:", error)
  }

  return (
    <div
      className="flex min-h-svh w-screen h-screen items-center justify-center p-6 md:p-10 relative"
      style={{
        backgroundImage: "url('/images/bg-2.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black opacity-30"></div>
      <div className="relative w-full max-w-sm bg-white bg-opacity-60 p-3 rounded-xl shadow-lg">
        <InfluencerLoginForm handleLogin={signInWithGoogle} />
      </div>
    </div>
  )
}
