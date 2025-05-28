
import React from "react";
import PageLayout from "../components/PageLayout";
import { useAppSelector } from "@/store/hooks";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Edit, Camera } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();
  const { businessDetails } = useAppSelector((state) => state.onboarding);

  // Mock user data (would normally come from auth state)
  const userData = {
    name: "Diwakar Patel",
    profileImage: "/lovable-uploads/511c30f4-03a9-4a9a-b603-954ab05a8845.png"
  };
  
  return (
    <PageLayout title="My Profile" onBack={() => navigate(-1)}>
      <div className="flex flex-col items-center px-4 pt-8 pb-20">
        {/* Profile Avatar */}
        <div className="relative mb-6">
          <Avatar className="h-24 w-24 border-4 border-white shadow-md">
            {userData.profileImage ? (
              <AvatarImage src={userData.profileImage} alt={userData.name} />
            ) : (
              <AvatarFallback className="bg-[#09A0DC] text-white text-xl">
                {userData.name?.charAt(0)}
              </AvatarFallback>
            )}
          </Avatar>
          <div className="absolute bottom-0 right-0 bg-[#09A0DC] rounded-full p-1.5 shadow-md">
            <Camera size={16} className="text-white" />
          </div>
        </div>
        
        {/* User Name */}
        <h2 className="text-xl font-semibold mb-4">{userData.name}</h2>
        
        {/* Action Buttons */}
        <div className="flex gap-4 mb-6 w-full max-w-xs">
          <button className="flex items-center gap-2 px-4 py-2 text-[#09A0DC] border border-[#09A0DC] rounded-md flex-1 justify-center">
            <Edit size={16} />
            <span>Edit Profile</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-red-500 border border-red-500 rounded-md flex-1 justify-center">
            <span>Deactivate</span>
          </button>
        </div>
        
        {/* Business Details */}
        <Card className="w-full rounded-xl overflow-hidden shadow mb-8">
          <div className="p-4 bg-white">
            <h3 className="text-lg font-medium mb-2">Business Details</h3>
          </div>
          <div className="p-4 bg-[#E6F7FC]">
            <div className="grid grid-cols-2 gap-y-4">
              <div>
                <p className="text-gray-600 text-sm">Legal Business Name</p>
                <p className="font-medium">{businessDetails.legalBusinessName || "Handloom Gifts Business"}</p>
              </div>
              
              <div>
                <p className="text-gray-600 text-sm">Brand Name</p>
                <p className="font-medium">{businessDetails.brandName || "Le Craft Impression"}</p>
              </div>
              
              <div>
                <p className="text-gray-600 text-sm">Contact Number</p>
                <p className="font-medium">{businessDetails.contactNumber || "+91-9205633457"}</p>
              </div>
              
              <div>
                <p className="text-gray-600 text-sm">Business Type</p>
                <p className="font-medium">{businessDetails.businessType || "Sole Proprietorship"}</p>
              </div>
              
              <div>
                <p className="text-gray-600 text-sm">B2B ID</p>
                <p className="font-medium">{businessDetails.b2bId || "Sample 1"}</p>
              </div>
            </div>
          </div>
        </Card>
        
        {/* App Version */}
        <div className="mt-auto pt-8 flex flex-col items-center text-gray-500 text-sm">
          <p>App Version: 1.0.01</p>
          <div className="flex items-center gap-2 mt-1">
            <span>Powered by</span>
            <span className="font-bold">NPST</span>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Profile;
