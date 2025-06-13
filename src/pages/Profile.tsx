import React from "react";
import PageLayout from "../components/PageLayout";
import { useAppSelector } from "@/store/hooks";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Edit, Camera } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Card } from "@/components/ui/card";
import { Link, useNavigate } from "react-router-dom";
import { DEACTIVATE, EDIT, PO_ICON, POWERDBY_NPST } from "@/constants/images";
import { MobileCarousel } from "@/components/Profile/CarouselCustomArrows";

const Profile = () => {
  const navigate = useNavigate();
  const { businessDetails } = useAppSelector((state) => state.onboarding);

  // Mock user data (would normally come from auth state)
  const userData = {
    name: "Diwakar Patel",
    profileImage: "/lovable-uploads/511c30f4-03a9-4a9a-b603-954ab05a8845.png",
  };

  return (
    <PageLayout title="My Profile" isBottom={false} onBack={() => navigate(-1)}>
      <div className="flex flex-col items-center pt-8 pl-4 pr-4">
        <Card className="w-full rounded-xl  overflow-hidden mt-24 shadow mb-0 p-4">
          {/* Profile Avatar */}
          <div className=" absolute  bg-[#00AEFF] left-[50%] right-[50%] border-4-red flex justify-center items-center">
            <Avatar className="h-[150px] relative w-[150px] bg-[white] border-8 border-[#00AEFF] top-[-100px] z-20 shadow-md">
              {userData.profileImage ? (
                <AvatarImage
                  src={
                    "https://cdn3.iconfinder.com/data/icons/hexagon-office-business-set-2/153/81-512.png"
                  }
                  alt={userData.name}
                />
              ) : (
                <AvatarFallback className="bg-[#09A0DC] text-white text-xl">
                  {userData.name?.charAt(0)}
                </AvatarFallback>
              )}
            </Avatar>
          </div>

          {/* User Name */}
          <h2 className="text-xl mt-16 text-center font-semibold mb-4">
            {userData.name}
          </h2>

          {/* Action Buttons */}
          <div className="flex items-center justify-center w-full">
            <Link
              to=""
              className="flex items-center mr-4 text-[#09A0DC] text-sm"
            >
              <img src={EDIT} style={{ height: "16px" }} />
              <span className="ml-1">Edit Profile</span>
            </Link>
            <Link
              to=""
              className="flex items-center ml-4 text-[#09A0DC] text-sm"
            >
              <img src={DEACTIVATE} style={{ height: "16px" }} />
              <span className="ml-1 underline">Deactivate</span>
            </Link>
          </div>

          {/* Business Details */}
          <div className="bg-white mt-4">
            <h3 className="text-lg font-medium mb-2">Business Details</h3>
          </div>
          <div className="p-4 bg-[#E6F7FC] rounded-[9px]">
            <div className="grid grid-cols-2 gap-y-4 mt-2">
              <div>
                <p className="text-gray-600 text-sm">Legal Business Name</p>
              </div>
              <div>
                <p className="font-medium">
                  {businessDetails.legalBusinessName ||
                    "Handloom Gifts Business"}
                </p>
              </div>
            </div>
            <div>
              <div className="grid grid-cols-2 gap-y-4 mt-2">
                <div>
                  <p className="text-gray-600 text-sm">Brand Name</p>
                </div>
                <div>
                  <p className="font-medium">
                    {businessDetails.brandName || "Le Craft Impression"}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-y-4 mt-2">
              <div>
                <p className="text-gray-600 text-sm">Contact Number</p>
              </div>
              <div>
                <p className="font-medium">
                  {businessDetails.contactNumber || "+91-9205633457"}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-y-4 mt-2">
              <div>
                <p className="text-gray-600 text-sm">Business Type</p>
              </div>
              <div>
                <p className="font-medium">
                  {businessDetails.businessType || "Sole Proprietorship"}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-y-4 mt-2">
              <div>
                <p className="text-gray-600 text-sm">B2B ID</p>
              </div>
              <div>
                <p className="font-medium">
                  {businessDetails.b2bId || "Sample 1"}
                </p>
              </div>
            </div>
          </div>

          {/* TEst */}

          {/* <MobileCarousel /> */}


        </Card>
        {/* App Version */}
        <div className="mt-auto  pt-20 flex flex-col items-center text-gray-500 text-sm">
          <p>App Version: 1.0.01</p>
          <div className="flex items-center gap-2 mt-1">
            <img src={POWERDBY_NPST} style={{ height: "25px" }} />
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Profile;
