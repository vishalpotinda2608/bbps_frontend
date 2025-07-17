import {
  Drawer,
  DrawerContent,
  DrawerHandle,
  DrawerOverlay,
  DrawerPortal,
} from "../ui/drawer";
import { Button } from "@/components/ui/button";

const ProfileStatusChange = ({
  actionName,
  drawerState,
  onOpenChange,
  cancleHandle
}: {
  actionName: string;
  drawerState: boolean;
  onOpenChange: () => void;
  cancleHandle: (valu:boolean) => void
}) => {
  return (
    <Drawer
      open={drawerState}
      onOpenChange={() => cancleHandle(false)}
      // onClose={handleCose}
    >
      <DrawerPortal>
        <DrawerOverlay />
        <DrawerHandle />
        <DrawerContent className="max-h-[90vh] pb-4">
          <div className="mb-14 px-6">
            {/* <h2 className="text-lg font-semibold text-gray-900 mb-1">
              Payment Method
            </h2> */}
            <p className="text-lg text-gray-500 w-full text-center">
              You're about to {actionName} your account.
            </p>
            <p className="text-lg text-gray-500 w-full text-center">Continue?</p>
          </div>
          {/* <div className="mt-[6rem]"> */}
          <div className="flex z-4 fixed bottom-0 gap-4 px-5 py-2 self-center bg-white border border-white justify-center w-full">
            <Button
              type="button"
              variant="outline"
              size="lg"
              className="flex-1 text-[#222] border-[#e1e1e1] bg-[#fff]"
              onClick={() => cancleHandle(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              size="lg"
              className="flex-1 bg-[#09A0DC] hover:bg-[#1eaedb] text-white font-semibold"
              // disabled={error.length > 0 && notShowSubm}
              onClick={onOpenChange}
            >
              Continue
            </Button>
            {/* </div> */}
          </div>
        </DrawerContent>
      </DrawerPortal>
    </Drawer>
  );
};

export default ProfileStatusChange;
