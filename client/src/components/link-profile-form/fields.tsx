import { Camera, DeleteIcon, X } from "lucide-react"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Label } from "../ui/label"
import { Textarea } from "../ui/textarea"
import { FormDataType, FormErrors } from "./link-profile-form"
import { ServiceType } from "@/types/service-types"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"

interface FieldProps {
  formData: FormDataType
  setFormData: React.Dispatch<React.SetStateAction<FormDataType>>
  errors: FormErrors
  setErrors?: React.Dispatch<React.SetStateAction<FormErrors>>
}

interface ImageUploadFieldProps extends Omit<FieldProps, "setErrors"> {
  handleImageChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

interface ImagePreviewProps {
  formData: FormDataType
  setFormData: React.Dispatch<React.SetStateAction<FormDataType>>
}

export const NameField: React.FC<FieldProps> = ({ formData, setFormData, errors, setErrors }) => (
  <div className="flex flex-col items-start w-full gap-2">
    <Label htmlFor="name" className="text-base font-medium">
      Name
    </Label>
    <Input
      id="name"
      placeholder="Anamika Pandey"
      value={formData.name}
      onChange={(e) => {
        setFormData((prev) => ({ ...prev, name: e.target.value }))
        setErrors?.((prev) => ({ ...prev, name: "" }))
      }}
      className="h-12 text-sm"
      aria-description="Enter a catchy title for your flex listing"
    />
    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
  </div>
)

export const UsernameField: React.FC<FieldProps> = ({
  formData,
  setFormData,
  errors,
  setErrors,
}) => (
  <div className="flex flex-col items-start w-full gap-2">
    <Label htmlFor="username" className="text-sm font-medium">
      Username
    </Label>
    <Input
      id="username"
      placeholder="anamika_pandey"
      value={formData.username}
      onChange={(e) => {
        setFormData((prev) => ({ ...prev, username: e.target.value }))
        setErrors?.((prev) => ({ ...prev, username: "" }))
      }}
      className="h-12 text-base"
      aria-description="Enter your instagram username"
    />
    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
  </div>
)

export const InstagramUsernameField: React.FC<FieldProps> = ({
  formData,
  setFormData,
  errors,
  setErrors,
}) => (
  <div className="flex flex-col items-start w-full gap-2">
    <Label htmlFor="instagram-username" className="text-sm font-medium">
      Instagram Username (note that this will be your GetYourFlex username as well)
    </Label>
    <Input
      id="instagram-username"
      placeholder="anamika_pandey"
      value={formData.instagram_username}
      onChange={(e) => {
        setFormData((prev) => ({ ...prev, instagram_username: e.target.value }))
        setErrors?.((prev) => ({ ...prev, instagram_username: "" }))
      }}
      className="h-12 text-base"
      aria-description="Enter your instagram username"
    />
    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
  </div>
)

export const AboutField: React.FC<FieldProps> = ({ formData, setFormData, errors, setErrors }) => (
  <div className="flex flex-col items-start w-full gap-2">
    <Label htmlFor="bio" className="text-sm font-medium">
      Bio
    </Label>
    <Textarea
      id="bio"
      placeholder="🎨✨ Makeup Artist | 📸 Model | Creating beauty on faces & in frames 💄 DM for bookings 💌"
      className="min-h-[120px] text-base"
      value={formData.bio}
      onChange={(e) => {
        setFormData((prev) => ({ ...prev, bio: e.target.value }))
        setErrors?.((prev) => ({ ...prev, bio: "" }))
      }}
    />
    {errors.bio && <p className="text-red-500 text-sm mt-1">{errors.bio}</p>}
  </div>
)

export const ImageUploadField: React.FC<ImageUploadFieldProps> = ({
  formData,
  setFormData,
  errors,
  handleImageChange,
}) => (
  <div className="flex flex-col items-start w-full gap-2">
    <Label htmlFor="imageUpload" className="text-sm font-medium">
      Your Image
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

export const ImagePreview: React.FC<ImagePreviewProps> = ({ formData, setFormData }) =>
  formData.imagePreview ? (
    <div className="relative flex justify-center items-center w-full">
      <img src={formData.imagePreview} alt="Preview" className="max-h-48 mx-auto rounded-lg" />
      <button
        type="button"
        className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 w-[34px] h-[34px] flex justify-center items-center"
        onClick={() => setFormData((prev) => ({ ...prev, image: null, imagePreview: "" }))}
      >
        <X className="w-4 h-4 pr-0" />
      </button>
    </div>
  ) : (
    <label htmlFor="imageUpload" className="cursor-pointer flex flex-col items-center w-full gap-2">
      <Camera className="w-8 h-8 mx-auto mb-2 text-gray-400" />
      <p className="text-sm text-gray-500">Click to upload or drag and drop</p>
      <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 1MB</p>
    </label>
  )

export const LinkTypeField: React.FC<FieldProps> = ({ formData, setFormData, errors }) => {
  const handleAddLink = () => {
    setFormData((prev) => ({
      ...prev,
      linkTypes: [...prev.linkTypes, { name: "", url: "", type: "" }],
    }))
  }

  const handleLinkChange = (index: number, field: "name" | "url" | "type", value: string) => {
    const newLinkTypes = [...formData.linkTypes]
    newLinkTypes[index][field] = value
    setFormData((prev) => ({ ...prev, linkTypes: newLinkTypes }))
  }

  const handleRemoveLink = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      linkTypes: prev.linkTypes.filter((_, i) => i !== index),
    }))
  }

  return (
    <div className="flex flex-col items-start w-full gap-8 lg:gap-2">
      <p className="text-sm font-medium">Link</p>
      {formData.linkTypes.map((linkType, index) => (
        <div key={index} className="flex flex-col justify-start lg:flex-row gap-2 w-full">
          <Input
            placeholder="Label"
            value={linkType.name}
            onChange={(e) => handleLinkChange(index, "name", e.target.value)}
            className="flex-1"
          />
          <Input
            placeholder="URL"
            value={linkType.url}
            onChange={(e) => handleLinkChange(index, "url", e.target.value)}
            className="flex-1"
          />
          <div className="flex gap-2">
            <Select
              onValueChange={(value) => {
                handleLinkChange(index, "type", value)
              }}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Link type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="youtube">Youtube</SelectItem>
                <SelectItem value="twitter">Twitter</SelectItem>
                <SelectItem value="instagram">Instagram</SelectItem>
                <SelectItem value="linkedin">Linkedin</SelectItem>
                <SelectItem value="facebook">Facebook</SelectItem>
                <SelectItem value="store">Online store</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
            <Button type="button" onClick={() => handleRemoveLink(index)} className="self-center">
              <DeleteIcon className="w-4 h-4" />
            </Button>
          </div>
        </div>
      ))}
      <Button type="button" onClick={handleAddLink} className="mt-2">
        Add Link
      </Button>
      {errors.linkTypes && <p className="text-red-500 text-sm mt-1">{errors.linkTypes}</p>}
    </div>
  )
}

export const ServiceTypeField: React.FC<
  Omit<FieldProps, "setErrors"> & { services: ServiceType[] }
> = ({ formData, setFormData, errors, services }) => (
  <div className="flex flex-col items-start w-full gap-2">
    <Label className="text-base font-medium">Service</Label>
    <div className="grid grid-cols-3 gap-4">
      {services.map((service, index) => (
        <Button
          key={index}
          type="button"
          variant={formData.serviceType.includes(service.type) ? "default" : "outline"}
          className={`flex items-center justify-center h-auto py-3 ${formData.serviceType.includes(service.type) ? "bg-primary" : ""}`}
          onClick={() =>
            setFormData((prev) => {
              const newServiceType = prev.serviceType.includes(service.type)
                ? prev.serviceType.filter((s) => s !== service.type)
                : [...prev.serviceType, service.type]
              return { ...prev, serviceType: newServiceType }
            })
          }
        >
          {service.name}
        </Button>
      ))}
    </div>
    {errors.serviceType && <p className="text-red-500 text-sm mt-1">{errors.serviceType}</p>}
  </div>
)
