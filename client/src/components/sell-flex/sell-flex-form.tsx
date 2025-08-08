import { cn } from "@/lib/utils"
import { Card, CardContent, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Camera, Video, Instagram, Loader2Icon } from "lucide-react"
import React from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { createPost } from "@/lib/supabase/flex"
import { AuthStore } from "@/store/auth-store"
import { getPresignedUrl, uploadPhoto } from "@/lib/service/upload-service"
import dayjs from "dayjs"
import { bucketBaseUrl } from "@/lib/constants"

// Types
interface CardComponentProps {
  className?: string
  data?: unknown
}

interface FormData {
  title: string
  description: string
  image: File | null
  imagePreview: string
  price: string
  contentType: {
    hasImage: boolean
    hasVideo: boolean
    hasInstaStory: boolean
  }
  accountType: string
  upiId: string
  telegramId: string
  termsAccepted: boolean
}

interface FormErrors {
  title: string
  description: string
  image: string
  price: string
  contentType: string
  accountType: string
  upiId: string
  telegramId: string
}

interface FieldProps {
  formData: FormData
  setFormData: React.Dispatch<React.SetStateAction<FormData>>
  errors: FormErrors
  setErrors?: React.Dispatch<React.SetStateAction<FormErrors>>
}

interface ImageUploadFieldProps extends Omit<FieldProps, "setErrors"> {
  handleImageChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

interface ImagePreviewProps {
  formData: FormData
  setFormData: React.Dispatch<React.SetStateAction<FormData>>
}

interface ContentTypeButtonProps {
  icon: React.ReactNode
  label: string
  isSelected: boolean
  onClick: () => void
}

interface TermsSectionProps {
  title: string
  items: string[]
}

// Form Field Components
const TitleField: React.FC<FieldProps> = ({ formData, setFormData, errors, setErrors }) => (
  <div className="space-y-3">
    <Label htmlFor="title" className="text-base font-medium">
      Title
    </Label>
    <Input
      id="title"
      placeholder="e.g. Diljit Dosanjh Concert VIP Tickets"
      value={formData.title}
      onChange={(e) => {
        setFormData((prev) => ({ ...prev, title: e.target.value }))
        setErrors?.((prev) => ({ ...prev, title: "" }))
      }}
      className="h-12 text-base"
      aria-description="Enter a catchy title for your flex listing"
    />
    {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
  </div>
)

const DescriptionField: React.FC<FieldProps> = ({ formData, setFormData, errors, setErrors }) => (
  <div className="space-y-3 mt-6">
    <Label htmlFor="description" className="text-base font-medium">
      Description
    </Label>
    <Textarea
      id="description"
      placeholder="Describe your flex in detail - include date, location, and what makes it special"
      className="min-h-[120px] text-base"
      value={formData.description}
      onChange={(e) => {
        setFormData((prev) => ({ ...prev, description: e.target.value }))
        setErrors?.((prev) => ({ ...prev, description: "" }))
      }}
    />
    {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
  </div>
)

const ImageUploadField: React.FC<ImageUploadFieldProps> = ({
  formData,
  setFormData,
  errors,
  handleImageChange,
}) => (
  <div className="space-y-3 mt-6">
    <Label htmlFor="imageUpload" className="text-base font-medium">
      Upload Image
    </Label>
    <div className="border-2 border-dashed rounded-lg p-6 text-center">
      <Input
        id="imageUpload"
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleImageChange}
      />
      <ImagePreview formData={formData} setFormData={setFormData} />
    </div>
    {errors.image && <p className="text-red-500 text-sm mt-1">{errors.image}</p>}
  </div>
)

const ImagePreview: React.FC<ImagePreviewProps> = ({ formData, setFormData }) =>
  formData.imagePreview ? (
    <div className="relative">
      <img src={formData.imagePreview} alt="Preview" className="max-h-48 mx-auto rounded-lg" />
      <button
        type="button"
        className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
        onClick={() => setFormData((prev) => ({ ...prev, image: null, imagePreview: "" }))}
      >
        ×
      </button>
    </div>
  ) : (
    <label htmlFor="imageUpload" className="cursor-pointer">
      <Camera className="w-8 h-8 mx-auto mb-2 text-gray-400" />
      <p className="text-sm text-gray-500">Click to upload or drag and drop</p>
      <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 10MB</p>
    </label>
  )

const PriceField: React.FC<FieldProps> = ({ formData, setFormData, errors, setErrors }) => (
  <div className="space-y-3 mt-6">
    <Label htmlFor="price" className="text-base font-medium">
      Price (₹)
    </Label>
    <Input
      id="price"
      type="number"
      placeholder="Enter price"
      value={formData.price}
      onChange={(e) => {
        setFormData((prev) => ({ ...prev, price: e.target.value }))
        setErrors?.((prev) => ({ ...prev, price: "" }))
      }}
      className="h-12 text-base"
      min="0"
    />
    {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price}</p>}
  </div>
)

const ContentTypeField: React.FC<Omit<FieldProps, "setErrors">> = ({
  formData,
  setFormData,
  errors,
}) => (
  <div className="space-y-3 mt-6">
    <Label className="text-base font-medium">Content Type</Label>
    <div className="grid grid-cols-3 gap-4">
      <ContentTypeButton
        icon={<Camera className="w-5 h-5" />}
        label="Image"
        isSelected={formData.contentType.hasImage}
        onClick={() =>
          setFormData((prev) => ({
            ...prev,
            contentType: {
              ...prev.contentType,
              hasImage: !prev.contentType.hasImage,
            },
          }))
        }
      />
      <ContentTypeButton
        icon={<Video className="w-5 h-5" />}
        label="Video"
        isSelected={formData.contentType.hasVideo}
        onClick={() =>
          setFormData((prev) => ({
            ...prev,
            contentType: {
              ...prev.contentType,
              hasVideo: !prev.contentType.hasVideo,
            },
          }))
        }
      />
      <ContentTypeButton
        icon={<Instagram className="w-5 h-5" />}
        label="Story"
        isSelected={formData.contentType.hasInstaStory}
        onClick={() =>
          setFormData((prev) => ({
            ...prev,
            contentType: {
              ...prev.contentType,
              hasInstaStory: !prev.contentType.hasInstaStory,
            },
          }))
        }
      />
    </div>
    {errors.contentType && <p className="text-red-500 text-sm mt-1">{errors.contentType}</p>}
  </div>
)

const ContentTypeButton: React.FC<ContentTypeButtonProps> = ({
  icon,
  label,
  isSelected,
  onClick,
}) => (
  <Button
    type="button"
    variant={isSelected ? "default" : "outline"}
    className={`flex flex-col items-center gap-2 h-auto py-3 ${isSelected ? "bg-primary" : ""}`}
    onClick={onClick}
  >
    {icon}
    <span className="text-sm">{label}</span>
  </Button>
)

const AccountTypeField: React.FC<Omit<FieldProps, "setErrors">> = ({
  formData,
  setFormData,
  errors,
}) =>
  formData.contentType.hasInstaStory && (
    <div className="space-y-3 mt-6">
      <Label className="text-base font-medium">Account Type</Label>
      <div className="grid grid-cols-2 gap-4">
        <Button
          type="button"
          variant={formData.accountType === "male" ? "default" : "outline"}
          className={`h-12 ${formData.accountType === "male" ? "bg-primary" : ""}`}
          onClick={() => setFormData((prev) => ({ ...prev, accountType: "male" }))}
        >
          Male Account
        </Button>
        <Button
          type="button"
          variant={formData.accountType === "female" ? "default" : "outline"}
          className={`h-12 ${formData.accountType === "female" ? "bg-primary" : ""}`}
          onClick={() => setFormData((prev) => ({ ...prev, accountType: "female" }))}
        >
          Female Account
        </Button>
      </div>
      {errors.accountType && <p className="text-red-500 text-sm mt-1">{errors.accountType}</p>}
    </div>
  )

const ContactFields: React.FC<FieldProps> = ({ formData, setFormData, errors, setErrors }) => (
  <>
    <div className="space-y-3 mt-6">
      <Label htmlFor="upiId" className="text-base font-medium">
        UPI ID
      </Label>
      <Input
        id="upiId"
        placeholder="yourname@upi"
        value={formData.upiId}
        onChange={(e) => {
          setFormData((prev) => ({ ...prev, upiId: e.target.value }))
          setErrors?.((prev) => ({ ...prev, upiId: "" }))
        }}
        className="h-12 text-base"
      />
      {errors.upiId && <p className="text-red-500 text-sm mt-1">{errors.upiId}</p>}
    </div>

    <div className="space-y-3 mt-6">
      <Label htmlFor="telegram" className="text-base font-medium">
        Telegram ID
      </Label>
      <Input
        id="telegram"
        placeholder="@yourusername"
        value={formData.telegramId}
        onChange={(e) => {
          setFormData((prev) => ({ ...prev, telegramId: e.target.value }))
          setErrors?.((prev) => ({ ...prev, telegramId: "" }))
        }}
        className="h-12 text-base"
      />
      {errors.telegramId && <p className="text-red-500 text-sm mt-1">{errors.telegramId}</p>}
    </div>
  </>
)

const TermsAndConditions: React.FC<Omit<ImagePreviewProps, "setErrors">> = ({
  formData,
  setFormData,
}) => (
  <div className="mt-6">
    <Dialog>
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="terms"
          checked={formData.termsAccepted}
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              termsAccepted: e.target.checked,
            }))
          }
          className="h-4 w-4 rounded border-gray-300 text-green-600 focus:ring-green-600 cursor-pointer"
        />
        <Label htmlFor="terms" className="text-sm">
          I agree to the{" "}
          <DialogTrigger className="bg-green-600 hover:bg-green-700 text-white px-2 py-1 rounded-md font-medium">
            Terms and Conditions
          </DialogTrigger>
        </Label>
      </div>
      <DialogContent className="sm:max-w-[500px]">
        <TermsContent />
      </DialogContent>
    </Dialog>
  </div>
)

const TermsContent: React.FC = () => (
  <>
    <DialogHeader>
      <DialogTitle className="text-2xl font-bold text-center">Terms and Conditions</DialogTitle>
    </DialogHeader>
    <div className="mt-6 space-y-6 text-sm leading-relaxed">
      <TermsSection
        title="Content Ownership & Rights"
        items={[
          "You must be the original owner of all content you're selling",
          "Content must not violate any copyright or intellectual property rights",
          "No explicit, inappropriate, or illegal content is permitted",
        ]}
      />
      <TermsSection
        title="Listing & Sales"
        items={[
          "You are responsible for the accuracy of your listing details",
          "All prices must be listed in Indian Rupees (₹)",
        ]}
      />
      <TermsSection
        title="Communication & Payments"
        items={[
          "Maintain active communication through Telegram",
          "All payments are processed securely via UPI",
          "Response time should not exceed 2 hours",
          "Payment settlement will happen at End of Day",
        ]}
      />
    </div>
  </>
)

const TermsSection: React.FC<TermsSectionProps> = ({ title, items }) => (
  <div className="space-y-4">
    <h3 className="font-semibold text-lg">{title}</h3>
    <ul className="list-disc pl-5 space-y-2">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  </div>
)

type formDataType = {
  title: string
  description: string
  image: File | null
  imagePreview: string
  price: string
  contentType: {
    hasImage: boolean
    hasVideo: boolean
    hasInstaStory: boolean
  }
  accountType: string
  upiId: string
  telegramId: string
  termsAccepted: boolean
}

interface CardComponentProps extends React.ComponentProps<typeof Card> {
  setIsDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>
  refetchPosts: () => void
}

// Main Form Component
export function SellFlexForm({
  className,
  setIsDrawerOpen,
  refetchPosts,
  ...props
}: Omit<CardComponentProps, "data">) {
  const user = AuthStore.getState().userDetails
  const [formSubmitting, setFormSubmitting] = React.useState(false)

  const [formData, setFormData] = React.useState<FormData>({
    title: "",
    description: "",
    image: null,
    imagePreview: "",
    price: "",
    contentType: {
      hasImage: false,
      hasVideo: false,
      hasInstaStory: false,
    },
    accountType: "",
    upiId: "",
    telegramId: "",
    termsAccepted: false,
  })

  const [errors, setErrors] = React.useState<FormErrors>({
    title: "",
    description: "",
    image: "",
    price: "",
    contentType: "",
    accountType: "",
    upiId: "",
    telegramId: "",
  })

  const validateForm = () => {
    let isValid = true
    const newErrors = { ...errors }

    // Title validation
    if (!formData.title.trim()) {
      newErrors.title = "Title is required"
      isValid = false
    } else if (formData.title.length < 10) {
      newErrors.title = "Title must be at least 10 characters long"
      isValid = false
    }

    // Description validation
    if (!formData.description.trim()) {
      newErrors.description = "Description is required"
      isValid = false
    } else if (formData.description.length < 30) {
      newErrors.description = "Description must be at least 30 characters long"
      isValid = false
    }

    // Image validation
    if (!formData.image) {
      newErrors.image = "Please upload an image"
      isValid = false
    }

    // Price validation
    if (!formData.price) {
      newErrors.price = "Price is required"
      isValid = false
    } else if (parseFloat(formData.price) <= 0) {
      newErrors.price = "Price must be greater than 0"
      isValid = false
    }

    // Content Type validation - at least one must be selected
    if (
      !formData.contentType.hasImage &&
      !formData.contentType.hasVideo &&
      !formData.contentType.hasInstaStory
    ) {
      newErrors.contentType = "Please select at least one content type"
      isValid = false
    }

    // Account Type validation for Instagram Story
    if (formData.contentType.hasInstaStory && !formData.accountType) {
      newErrors.accountType = "Please select an account type"
      isValid = false
    }

    // UPI ID validation
    if (!formData.upiId.trim()) {
      newErrors.upiId = "UPI ID is required"
      isValid = false
    } else if (!formData.upiId.includes("@")) {
      newErrors.upiId = "Please enter a valid UPI ID"
      isValid = false
    }

    // Telegram ID validation
    if (!formData.telegramId.trim()) {
      newErrors.telegramId = "Telegram ID is required"
      isValid = false
    } else if (!formData.telegramId.startsWith("@")) {
      newErrors.telegramId = "Telegram ID must start with @"
      isValid = false
    }

    // Terms validation
    if (!formData.termsAccepted) {
      isValid = false
    }

    setErrors(newErrors)
    return isValid
  }

  const handleSubmit = async (e: React.FormEvent, formData: formDataType) => {
    e.preventDefault()

    const orderId = Math.random().toString(36).substring(6)

    if (validateForm()) {
      setFormSubmitting(true)
      const modifiedFileName = `${orderId}-(${dayjs(new Date()).format("DD-MM-YY")})-${formData.image!.name}`
      const modifiedFile = new File([formData.image!], modifiedFileName, {
        type: formData.image!.type,
      })

      const presignedUrl = await getPresignedUrl(modifiedFileName)
      const res = await uploadPhoto(presignedUrl, modifiedFile)

      if (!res.ok) {
        setFormSubmitting(false)
        return
      }

      await createPost(
        {
          title: formData.title,
          description: formData.description,
          contentType: getContentType(formData) || "",
          serviceType: getServiceType(formData) || "",
          accountType: formData.accountType,
          price: formData.price,
          upiId: formData.upiId,
          telegramId: formData.telegramId,
          contentUrl: `${bucketBaseUrl}${modifiedFileName}`,
          status: "approval_pending",
          orderId,
        },
        user!
      )

      refetchPosts()
      setFormSubmitting(false)
      setIsDrawerOpen(false)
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

  const getContentType = (formData: formDataType) => {
    if (formData.contentType.hasImage && formData.contentType.hasVideo) return "image,video"
    if (formData.contentType.hasImage) return "image"
    if (formData.contentType.hasVideo) return "video"
  }

  const getServiceType = (formData: formDataType) => {
    if (formData.contentType.hasInstaStory) return "story_mention"
  }

  return (
    <Card className={cn("w-full bg-transparent border-none", className)} {...props}>
      <CardContent className="h-[80vh] overflow-y-auto px-6 py-8 dark:bg-transparent relative">
        <div className="fixed top-0 left-0 right-0 z-10 bg-background border-b p-4">
          <CardTitle className="text-2xl font-bold text-center">Sell Your Flex</CardTitle>
          <p className="text-sm text-muted-foreground text-center mt-1">
            Share your experiences and earn money
          </p>
        </div>
        <form className="space-y-6 mt-12" onSubmit={(e) => handleSubmit(e, formData)}>
          <div>
            <TitleField
              formData={formData}
              setFormData={setFormData}
              errors={errors}
              setErrors={setErrors}
            />
            <DescriptionField
              formData={formData}
              setFormData={setFormData}
              errors={errors}
              setErrors={setErrors}
            />
            <ImageUploadField
              formData={formData}
              setFormData={setFormData}
              errors={errors}
              handleImageChange={handleImageChange}
            />
            <PriceField
              formData={formData}
              setFormData={setFormData}
              errors={errors}
              setErrors={setErrors}
            />
            <ContentTypeField formData={formData} setFormData={setFormData} errors={errors} />
            <AccountTypeField formData={formData} setFormData={setFormData} errors={errors} />
            <ContactFields
              formData={formData}
              setFormData={setFormData}
              errors={errors}
              setErrors={setErrors}
            />
            <TermsAndConditions formData={formData} setFormData={setFormData} />
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t">
              <Button
                type="submit"
                className="w-full h-12 text-base font-semibold bg-green-600 hover:bg-green-700 transition-colors duration-200"
                disabled={!formData.termsAccepted}
              >
                {formSubmitting && <Loader2Icon className="w-6 h-6 animate-spin mr-2" />}
                List Your Flex
              </Button>
            </div>
            <div className="h-16" />{" "}
            {/* Spacer to prevent content from being hidden behind fixed button */}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

export default SellFlexForm
