import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import { BrowserRouter } from "react-router-dom"
import { App } from "./App"
import { ToastContainer } from "react-toastify"
import { PostHogProvider } from "posthog-js/react"

const options = {
  api_host: "https://us.i.posthog.com",
}

const apiKey = "phc_AlQnpWwMi8EmgoJ4Mwj4VNXRzgAMZWcDw8CNie2QJD4"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <PostHogProvider apiKey={apiKey} options={options}>
        <App />
        <ToastContainer
          className="mt-5 ml-4 w-auto"
          aria-label={undefined}
          theme="colored"
          hideProgressBar
          autoClose={3000}
        />
      </PostHogProvider>
    </BrowserRouter>
  </StrictMode>
)
