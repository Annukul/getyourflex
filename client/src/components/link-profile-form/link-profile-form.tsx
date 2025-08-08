import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Loader2Icon } from "lucide-react"
import React, { useState } from "react"
import dayjs from "dayjs"
import { toast } from "react-toastify"
import { UserDetailsType } from "@/types/user-types"
import {
  NameField,
  AboutField,
  ImageUploadField,
  ServiceTypeField,
  LinkTypeField,
  InstagramUsernameField,
} from "./fields"
import { updateUser } from "@/lib/supabase/user"
import { getPresignedUrlForInfluencerProfile, uploadPhoto } from "@/lib/service/upload-service"
import { useUserStore } from "@/store/user-store"
import { ServiceType, UserServiceRelationType } from "@/types/service-types"
import { deleteServiceUserRelations, insertServiceUserRelations } from "@/lib/supabase/service"
import { createUserLink } from "@/lib/supabase/link"
import { UserLinkTypes } from "@/types/link-types"
import { influencerBucketBaseUrl } from "@/lib/constants"

export interface FormDataType {
  name: string
  bio: string
  username: string
  instagram_username: string
  image: File | null
  imagePreview: string
  serviceType: string[]
  linkTypes: { name: string; url: string; type: string }[]
}

export interface FormErrors {
  name: string
  bio: string
  username: string
  instagram_username: string
  image: string
  serviceType: string
  linkTypes: string
}

interface CardComponentProps extends React.ComponentProps<typeof Card> {
  setIsDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>
  refetchPosts: () => void
  user: UserDetailsType
  availableServices: ServiceType[]
  userServices: ServiceType[]
  userLinks: UserLinkTypes[]
  userServiceRelations: UserServiceRelationType[]
}

export function LinkProfileForm({
  className,
  setIsDrawerOpen,
  refetchPosts,
  user,
  availableServices,
  userServices,
  userLinks,
  userServiceRelations,
  ...props
}: Omit<CardComponentProps, "data">) {
  const { name, username, instagram_username, about, auth_id } = user

  const updateUserStore = useUserStore().updateUser

  const [formSubmitting, setFormSubmitting] = useState(false)
  const [isImageFieldVisible, setIsImageFieldVisible] = useState(user.image_url ? false : true)

  const [formData, setFormData] = useState<FormDataType>({
    name: name,
    bio: about,
    username: username,
    instagram_username: instagram_username,
    image: null,
    imagePreview: "",
    serviceType: userServices.map((service) => service.type),
    linkTypes: userLinks.map((link) => ({
      name: link.name,
      url: link.url,
      type: link.type,
    })),
  })

  const [errors, setErrors] = useState<FormErrors>({
    name: "",
    bio: "",
    username: "",
    instagram_username: "",
    image: "",
    serviceType: "",
    linkTypes: "",
  })

  const validateForm = () => {
    let isValid = true
    const newErrors = { ...errors }

    if (!formData.name.trim()) {
      newErrors.name = "Name is required"
      isValid = false
    } else if (formData.name.length > 15) {
      newErrors.name = "Name must be less than 15 characters"
      isValid = false
    }

    if (!formData.bio.trim()) {
      newErrors.bio = "Bio is required"
      isValid = false
    } else if (formData.bio.length > 90) {
      newErrors.bio = "Bio must be less than 90 characters"
      isValid = false
    }

    if (!formData.image && !user.image_url && !isImageFieldVisible) {
      newErrors.image = "Image is required"
      isValid = false
    }

    setErrors(newErrors)
    return isValid
  }

  const handleSubmit = async (e: React.FormEvent, formData: FormDataType) => {
    e.preventDefault()

    if (validateForm()) {
      setFormSubmitting(true)
      const modifiedFileName = isImageFieldVisible
        ? `${formData.instagram_username}-(${dayjs(new Date()).format("DD-MM-YY")})-${formData.image!.name}`
        : user.image_url!
      if (isImageFieldVisible) {
        const modifiedFile = new File([formData.image!], modifiedFileName, {
          type: formData.image!.type,
        })

        const presignedUrl = await getPresignedUrlForInfluencerProfile(modifiedFileName)
        const res = await uploadPhoto(presignedUrl, modifiedFile)

        if (!res.ok) {
          toast.error("Failed to upload image")
          setFormSubmitting(false)
          return
        }

        if (formData.image!.size > 5048576) {
          toast.error("Image size must be less than 5MB")
          setFormSubmitting(false)
          return
        }
      }

      const filteredLinks = formData.linkTypes
        .filter((link) => link.name.trim() !== "" && link.url.trim() !== "")
        .map((link) => ({
          name: link.name,
          url: link.url,
          type: link.type,
          influencer_id: user.id,
        }))

      await updateUser(auth_id, {
        name: formData.name,
        about: formData.bio,
        username: formData.instagram_username,
        instagram_username: formData.instagram_username,
        image_url: isImageFieldVisible
          ? `${influencerBucketBaseUrl}${modifiedFileName}`
          : user.image_url!,
        onboarding_status: "completed",
      }).then((res) => {
        if (res) {
          updateUserStore({
            ...user,
            name: formData.name,
            about: formData.bio,
            username: formData.instagram_username,
            instagram_username: formData.instagram_username,
            image_url: isImageFieldVisible
              ? `${influencerBucketBaseUrl}${modifiedFileName}`
              : user.image_url!,
            onboarding_status: "completed",
          })
        }
      })

      // Insert services
      const services = formData.serviceType.map((service) => {
        const s = availableServices.find((s) => s.type === service)
        return { influencerId: user.id, serviceId: s?.id || "" }
      })

      const newlyAddedServices = services.filter(
        (service) => !userServices.some((s) => s.id === service.serviceId)
      )

      const removedServices = userServiceRelations.filter(
        (service) => !services.some((s) => s.serviceId === service.service_id)
      )

      // Delete services
      if (removedServices.length > 0) {
        const _r = removedServices.map((r) => r.id)
        await deleteServiceUserRelations(_r)
      }

      await insertServiceUserRelations(newlyAddedServices)

      const newlyAddedLinks = filteredLinks.filter(
        (link) => !userLinks.some((l) => l.url === link.url)
      )

      // Insert links
      await createUserLink(newlyAddedLinks)

      refetchPosts()
      setFormSubmitting(false)
      setIsDrawerOpen(false)
      window.location.reload()
    }
  }
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setFormData((prev) => ({
        ...prev,
        image: file,
        imagePreview: URL.createObjectURL(file),
      }))
      setErrors((prev) => ({ ...prev, image: "" }))
    }
  }

  return (
    <Card className={cn("w-full bg-transparent border-none", className)} {...props}>
      <CardContent className="h-[90vh] overflow-y-auto px-6 py-8 dark:bg-transparent relative">
        <form className="space-y-6" onSubmit={(e) => handleSubmit(e, formData)}>
          <div className="flex flex-col gap-6">
            <NameField
              formData={formData}
              setFormData={setFormData}
              errors={errors}
              setErrors={setErrors}
            />
            <AboutField
              formData={formData}
              setFormData={setFormData}
              errors={errors}
              setErrors={setErrors}
            />
            <InstagramUsernameField
              formData={formData}
              setFormData={setFormData}
              errors={errors}
              setErrors={setErrors}
            />
            {!isImageFieldVisible ? (
              <div className="flex flex-col items-start w-full gap-2">
                <label htmlFor="imageUpload" className="text-sm font-medium">
                  Your Image
                </label>
                <div className="flex gap-4">
                  <img
                    src={user.image_url || ""}
                    alt="Your profile"
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                  <Button
                    variant="outline"
                    type="button"
                    onClick={() => setIsImageFieldVisible(true)}
                  >
                    Change image
                  </Button>
                </div>
              </div>
            ) : (
              <div className="w-full flex items-end gap-4">
                <ImageUploadField
                  formData={formData}
                  setFormData={setFormData}
                  errors={errors}
                  handleImageChange={handleImageChange}
                />
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => setIsImageFieldVisible(false)}
                >
                  Cancel
                </Button>
              </div>
            )}
            <ServiceTypeField
              formData={formData}
              setFormData={setFormData}
              errors={errors}
              services={availableServices}
            />
            <LinkTypeField formData={formData} setFormData={setFormData} errors={errors} />
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t">
              <Button
                type="submit"
                className="w-full h-12 text-base font-semibold bg-primary hover:bg-primary/80 transition-colors duration-200"
              >
                {formSubmitting && <Loader2Icon className="w-6 h-6 animate-spin mr-2" />}
                Update
              </Button>
            </div>
            <div className="h-[100px]" />
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

export default LinkProfileForm
