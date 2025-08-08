import "./App.css"
import { Routes, Route } from "react-router-dom"
import Index from "./routes"
import LoginPage from "./routes/auth/login"
import AuthCallback from "./routes/auth/auth-callback"
import Flex from "./routes/flex"
import InfluencerLoginPage from "./routes/auth/influencer-login"
import InfluencerAuthCallback from "./routes/auth/influencer-auth-callback"
import { InfluencerPage } from "./routes/influencer/influencer"
import { InfluencerOnboarding } from "./routes/influencer/onboarding"

export const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/flex/:id" element={<Flex />} />
      <Route path="/merchant/:id" element={<Index />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/inf/login" element={<InfluencerLoginPage />} />
      <Route path="/auth/callback" element={<AuthCallback />} />
      <Route path="/inf/auth/callback" element={<InfluencerAuthCallback />} />
      <Route path="/inf/onboarding" element={<InfluencerOnboarding />} />
      <Route path="/inf/:username" element={<InfluencerPage />} />
    </Routes>
  )
}
