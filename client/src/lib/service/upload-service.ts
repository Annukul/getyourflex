export const uploadPhoto = async (presignedUrl: string, file: File) => {
  const myHeaders = new Headers({ "Content-Type": "image/*" })
  const response = await fetch(presignedUrl, {
    method: "PUT",
    headers: myHeaders,
    body: file,
  })

  return response
}

export const getPresignedUrl = async (fileName: string) => {
  const response = await fetch(
    `https://server-delicate-sun-2065.fly.dev/api/upload-url?fileName=${fileName}`
  )
  const data = await response.json()
  return data.url
}

export const getPresignedUrlForInfluencerProfile = async (fileName: string) => {
  const response = await fetch(
    `https://server-delicate-sun-2065.fly.dev/api/inf/upload-url?fileName=${fileName}`
  )
  const data = await response.json()
  return data.url
}
