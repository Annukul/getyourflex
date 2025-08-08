import { useState } from "react"
import SellFlexForm from "./sell-flex/sell-flex-form"
import { Button } from "./ui/button"
import { Drawer, DrawerContent, DrawerTrigger } from "./ui/drawer"

export const SellFlexDrawer = ({ refetchPosts }: { refetchPosts: () => void }) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  return (
    <Drawer open={isDrawerOpen} onClose={() => setIsDrawerOpen(false)}>
      <DrawerTrigger asChild>
        <Button
          onClick={() => setIsDrawerOpen(true)}
          variant="default"
          className="font-semibold bg-gradient-to-r from-primary to-primary/80 hover:from-primary/80 hover:to-primary/90 text-white shadow-sm"
        >
          Sell Flex
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-2xl">
          <SellFlexForm setIsDrawerOpen={setIsDrawerOpen} refetchPosts={refetchPosts} />
        </div>
      </DrawerContent>
    </Drawer>
  )
}
