export interface AppMetadata {
  provider: string
  providers: string[]
}

export interface UserMetadata {
  avatar_url: string
  email: string
  email_verified: boolean
  full_name: string
  iss: string
  name: string
  phone_verified: boolean
  picture: string
  provider_id: string
  sub: string
}

export interface IdentityData {
  avatar_url: string
  email: string
  email_verified: boolean
  full_name: string
  iss: string
  name: string
  phone_verified: boolean
  picture: string
  provider_id: string
  sub: string
}

export interface Identity {
  identity_id: string
  id: string
  auth_id: string
  identity_data: IdentityData
  provider: string
  last_sign_in_at: string
  created_at: string
  updated_at: string
  email: string
}

export interface User {
  id: string
  aud: string
  role: string
  email: string
  email_confirmed_at: string
  phone: string
  confirmed_at: string
  last_sign_in_at: string
  app_metadata: AppMetadata
  user_metadata: UserMetadata
  identities: Identity[]
  created_at: string
  updated_at: string
  is_anonymous: boolean
}

export interface AuthResponse {
  access_token: string
  token_type: string
  expires_in: number
  expires_at: number
  refresh_token: string
  user: User
}

export const okay = {
  access_token:
    "eyJhbGciOiJIUzI1NiIsImtpZCI6IllFYnphQ3RTSm15NDRDNkQiLCJ0eXAiOiJKV1QifQ.eyJpc3MiOiJodHRwczovL2Jrb3VkYXFpcGV3Z3RydnJsYXl6LnN1cGFiYXNlLmNvL2F1dGgvdjEiLCJzdWIiOiJmYWUyN2MzMi1kNjFjLTRlOGMtYjUzNy1mM2ZkNWU3NWI0OTQiLCJhdWQiOiJhdXRoZW50aWNhdGVkIiwiZXhwIjoxNzM1MTI0MTM0LCJpYXQiOjE3MzUxMjA1MzQsImVtYWlsIjoidGhha3JhbmFudWt1bEBnbWFpbC5jb20iLCJwaG9uZSI6IiIsImFwcF9tZXRhZGF0YSI6eyJwcm92aWRlciI6Imdvb2dsZSIsInByb3ZpZGVycyI6WyJnb29nbGUiXX0sInVzZXJfbWV0YWRhdGEiOnsiYXZhdGFyX3VybCI6Imh0dHBzOi8vbGgzLmdvb2dsZXVzZXJjb250ZW50LmNvbS9hL0FDZzhvY0xOeGZzOTF3Mlg0dFlFNTB0RkxHVlV6amVsVWxVLS1yUVcydnJCdEdoVzJDWXRqeWdqPXM5Ni1jIiwiZW1haWwiOiJ0aGFrcmFuYW51a3VsQGdtYWlsLmNvbSIsImVtYWlsX3ZlcmlmaWVkIjp0cnVlLCJmdWxsX25hbWUiOiJBbm51a3VsIFRoYWtyYW4iLCJpc3MiOiJodHRwczovL2FjY291bnRzLmdvb2dsZS5jb20iLCJuYW1lIjoiQW5udWt1bCBUaGFrcmFuIiwicGhvbmVfdmVyaWZpZWQiOmZhbHNlLCJwaWN0dXJlIjoiaHR0cHM6Ly9saDMuZ29vZ2xldXNlcmNvbnRlbnQuY29tL2EvQUNnOG9jTE54ZnM5MXcyWDR0WUU1MHRGTEdWVXpqZWxVbFUtLXJRVzJ2ckJ0R2hXMkNZdGp5Z2o9czk2LWMiLCJwcm92aWRlcl9pZCI6IjExMTcxMTU3NTg4MDAyNzcxMzQ2MSIsInN1YiI6IjExMTcxMTU3NTg4MDAyNzcxMzQ2MSJ9LCJyb2xlIjoiYXV0aGVudGljYXRlZCIsImFhbCI6ImFhbDEiLCJhbXIiOlt7Im1ldGhvZCI6Im9hdXRoIiwidGltZXN0YW1wIjoxNzM1MTE1MzY5fV0sInNlc3Npb25faWQiOiIzMmNiZDNhZS1jOWU3LTQ1NzctYmY3My00NDQxNTQyYzNmODgiLCJpc19hbm9ueW1vdXMiOmZhbHNlfQ.KSW4PvYAtyjASKkJPodAm-s0JJ1_LMHfWZNVTPZR_H8",
  token_type: "bearer",
  expires_in: 3600,
  expires_at: 1735124134,
  refresh_token: "AQj65eAuHO5wPmLyXdiFRA",
  user: {
    id: "fae27c32-d61c-4e8c-b537-f3fd5e75b494",
    aud: "authenticated",
    role: "authenticated",
    email: "thakrananukul@gmail.com",
    email_confirmed_at: "2024-12-25T08:09:27.247182Z",
    phone: "",
    confirmed_at: "2024-12-25T08:09:27.247182Z",
    last_sign_in_at: "2024-12-25T08:29:29.983455Z",
    app_metadata: { provider: "google", providers: ["google"] },
    user_metadata: {
      avatar_url:
        "https://lh3.googleusercontent.com/a/ACg8ocLNxfs91w2X4tYE50tFLGVUzjelUlU--rQW2vrBtGhW2CYtjygj=s96-c",
      email: "thakrananukul@gmail.com",
      email_verified: true,
      full_name: "Annukul Thakran",
      iss: "https://accounts.google.com",
      name: "Annukul Thakran",
      phone_verified: false,
      picture:
        "https://lh3.googleusercontent.com/a/ACg8ocLNxfs91w2X4tYE50tFLGVUzjelUlU--rQW2vrBtGhW2CYtjygj=s96-c",
      provider_id: "111711575880027713461",
      sub: "111711575880027713461",
    },
    identities: [
      {
        identity_id: "4b3a94c1-8ca1-4e71-b829-c86e7bb1a546",
        id: "111711575880027713461",
        user_id: "fae27c32-d61c-4e8c-b537-f3fd5e75b494",
        identity_data: {
          avatar_url:
            "https://lh3.googleusercontent.com/a/ACg8ocLNxfs91w2X4tYE50tFLGVUzjelUlU--rQW2vrBtGhW2CYtjygj=s96-c",
          email: "thakrananukul@gmail.com",
          email_verified: true,
          full_name: "Annukul Thakran",
          iss: "https://accounts.google.com",
          name: "Annukul Thakran",
          phone_verified: false,
          picture:
            "https://lh3.googleusercontent.com/a/ACg8ocLNxfs91w2X4tYE50tFLGVUzjelUlU--rQW2vrBtGhW2CYtjygj=s96-c",
          provider_id: "111711575880027713461",
          sub: "111711575880027713461",
        },
        provider: "google",
        last_sign_in_at: "2024-12-25T08:09:27.240381Z",
        created_at: "2024-12-25T08:09:27.240439Z",
        updated_at: "2024-12-25T08:29:29.977264Z",
        email: "thakrananukul@gmail.com",
      },
    ],
    created_at: "2024-12-25T08:09:27.220481Z",
    updated_at: "2024-12-25T09:55:34.969203Z",
    is_anonymous: false,
  },
}
