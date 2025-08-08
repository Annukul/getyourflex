import { ServiceType } from "@/types/service-types"
import { servicesDesign } from "./mocks"

export const Services = ({
  userServices,
  isLoading,
}: {
  userServices: ServiceType[]
  isLoading: boolean
}) => {
  if (isLoading || !userServices) {
    return (
      <div className="flex justify-center items-center h-40">
        <p className="text-gray-500 animate-pulse">Loading services...</p>
      </div>
    )
  }

  return (
    <div>
      <p className="text-start text-[22px] mb-[12px] mt-[16px] font-regular ml-[24px]">Services</p>
      <div className="flex flex-row overflow-x-scroll space-x-4 scrollbar-hide px-[24px] scroll-hidden">
        {userServices.map((item) => {
          const serviceDesign = servicesDesign.find((service) => service.type === item.type)!
          return (
            <Service
              key={item.id}
              img={serviceDesign.img}
              toneOne={serviceDesign.tone_one}
              toneTwo={serviceDesign.tone_two}
              service={item}
            />
          )
        })}
      </div>
    </div>
  )
}

export const Service = ({
  img,
  toneOne,
  toneTwo,
  service,
}: {
  img: string
  toneOne: string
  toneTwo: string
  service: ServiceType
}) => {
  return (
    <div
      className="h-[250px] w-[200px] bg-[#FADADD] rounded-[12px] border-[1px] border-[#353535] p-[3px]  flex-shrink-0 shadow-lg"
      style={{
        backgroundColor: toneOne,
      }}
    >
      <div className="h-full w-full rounded-[8px] border-[1px] border-[#353535] overflow-hidden">
        <img src={img} />
        <div className="px-[8px]">
          <p
            className="text-[24px] font-bold text-[#FF6767] text-start w-[80%] leading-[28px]"
            style={{
              color: toneTwo,
            }}
          >
            {service.name}
          </p>
          <p
            className="text-[14px] leading-[14px] text-start text-[#FF6767] mt-1"
            style={{
              color: toneTwo,
            }}
          >
            {service.description}
          </p>
        </div>
      </div>
    </div>
  )
}
