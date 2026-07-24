import React, { useEffect, useState ,useRef} from "react";
import PageLayout from "../components/PageLayout";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { DEACTIVATE, ACTIVATE } from "@/constants/images";
import onBoardingService from "@/services/onBoardingService";
import {
  updateAddress,
  updateBankAccountDetails,
  updateBusinessDetails,
  updateBusinessIdentifier,
  updateOtherDetails,
  updatePanValidation,
  updateDocument,
} from "@/store/slices/onboardingSlice";
import { useMutation } from "@tanstack/react-query";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import profileService from "@/services/profileService";
import { updateLoadingDetails } from "@/store/slices/LoadingSlice";
import EditProfileV2 from "@/components/Profile/EditProfileV2";
import ProfileStatusChange from "@/components/Profile/ProfileStatusChange";
import BBPSNPSTFooter from "@/utils/BBPSNPSTFooter";
import { isMockMode } from "@/mock";
import { setMockStage } from "@/mock/session";

const Profile = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const {
    businessDetails,
    businessIdentifier,
    address,
    bankAccountDetails,
    otherDetails,
    panValidation,
    documents,
  } = useAppSelector((state) => state.onboarding);

  const [isEdit, setIsEdit] = useState(false);
  const [profileStatusChangeClicked, setProfileStatusChangeClicked] =
    useState(false);
  const [profileStatus, setProfileStatus] = useState<string | null>(null);
  const hasFetchedRef = useRef(false);

  // Extract primary b2bId and status
  const primaryB2BId = businessDetails?.b2bId?.[0];
  const currentStatus = primaryB2BId?.status || profileStatus;

  console.log(primaryB2BId);

  // Mutation for activate/deactivate profile
  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      if (currentStatus === "ACTIVE") {
        return await profileService.deactivateProfile(primaryB2BId?.b2bId);
      } else {
        return await profileService.reactivateProfile(primaryB2BId?.b2bId);
      }
    },
    onSettled: (data) => {
      dispatch(updateLoadingDetails({ isLoading: false }));

      console.log(data);
      if (data?.success) {
        const newStatus = currentStatus === "ACTIVE" ? "INACTIVE" : "ACTIVE";
        setProfileStatus(newStatus);

        dispatch(
          updateBusinessDetails({
            ...businessDetails,
            b2bId: businessDetails.b2bId.map((item, idx) =>
              idx === 0 ? { ...item, status: newStatus } : item
            ),
          })
        );

        dispatch(
          updateErrorDetails({
            title: "Success",
            displayError: `Your profile has been ${
              newStatus === "ACTIVE" ? "activated" : "deactivated"
            } successfully.`,
            success: true,
          })
        );
      } else {
        dispatch(
          updateErrorDetails({
            title: "Error",
            displayError: `Failed to ${
              currentStatus === "ACTIVE" ? "deactivate" : "activate"
            } profile. Please try again.`,
            success: false,
          })
        );
      }
    },
  });

  // Fetch profile data on mount
 useEffect(() => {
  if (hasFetchedRef.current) return;
  hasFetchedRef.current = true;

  const getDetails = async () => {
    dispatch(updateLoadingDetails({ isLoading: true }));

    try {
      // Demo: ensure mock session has a completed buyer so Profile has full data
      if (isMockMode) {
        setMockStage("COMPLETED");
      }

      const previousDetails = await onBoardingService.getReviewDetails();

      const biz = previousDetails?.data?.pan?.businesses?.[0];
      if (!biz) {
        throw new Error("Business details not found");
      }

      const b2b = biz?.b2BIds?.[0] || {};
      const bank = biz?.bankAccounts?.[0] || {};
      const addr = biz?.address || {};
      const others = biz?.otherDetails?.[0] || {};
      const identifiers = biz?.identifiers || [];
      const primaryFromList = identifiers.find(
        (i: any) => i.primaryBusinessIdentifier,
      );
      const otherFromList = identifiers.find(
        (i: any) => !i.primaryBusinessIdentifier,
      );

      dispatch(
        updateBusinessDetails({
          legalBusinessName: biz?.legalBusinessName || "",
          brandName: biz?.brandName || "",
          contactNumber: biz?.contactNumber || "",
          businessType: biz?.businessType || "",
          lineOfBusiness: biz?.lineOfBusiness || "",
          b2bId: biz?.b2BIds || [],
          businessId: biz?.businessId || "",
        }),
      );

      dispatch(
        updateBusinessIdentifier({
          priDocumentType:
            b2b.primaryIdentifier?.documentName ||
            primaryFromList?.documentName ||
            "",
          priDocumentId:
            b2b.primaryIdentifier?.documentId ||
            primaryFromList?.documentId ||
            "",
          priRegisteredName:
            b2b.primaryIdentifier?.registeredName ||
            primaryFromList?.registeredName ||
            biz?.legalBusinessName ||
            "",
          othDocumentType:
            b2b.otherIdentifier?.documentName ||
            otherFromList?.documentName ||
            "-",
          othDocumentId:
            b2b.otherIdentifier?.documentId ||
            otherFromList?.documentId ||
            "-",
          othRegisteredName:
            b2b.otherIdentifier?.registeredName ||
            otherFromList?.registeredName ||
            "-",
        }),
      );

      dispatch(
        updateAddress({
          addressType: addr.addressType || "",
          addressLine1: addr.addressLine1 || "",
          addressLine2: addr.addressLine2 || "-",
          city: addr.city || "",
          state: addr.state || "",
          country: addr.country || "",
          pincode: addr.pincode || "",
        }),
      );

      dispatch(
        updateBankAccountDetails({
          businessVpa: bank.businessVpa || "-",
          typeOfAccount: bank.accountType || "",
          ifsc: bank.ifsc || "",
          accountNumber: bank.accountNumber || "",
          beneficiaryName: bank.beneficiaryName || "",
        }),
      );

      dispatch(
        updateOtherDetails({
          alternateContNum: others.alternateContact || "-",
          secondaryEmail: others.alternateEmail || "-",
          cin: others.cin || "-",
          din: others.din || "-",
        }),
      );

      dispatch(
        updatePanValidation({
          buyerMobileNum: previousDetails.data?.mobile || "",
          panNumber: previousDetails.data?.pan?.panNumber || "",
          nameOnCard: previousDetails.data?.pan?.registeredName || "",
          mobileNumber: previousDetails.data?.mobile || "",
          doesUserExist: false,
        }),
      );

      dispatch(updateDocument(biz.documents || []));
    } catch (err) {
      console.error("Failed to load profile details", err);
      dispatch(
        updateErrorDetails({
          title: "Error",
          displayError: "Unable to load profile details",
          success: false,
        }),
      );
    } finally {
      dispatch(updateLoadingDetails({ isLoading: false }));
    }
  };

  getDetails();
}, [dispatch]);


  // Sync profile status
  useEffect(() => {
    if (primaryB2BId?.status && profileStatus === null) {
      setProfileStatus(primaryB2BId.status);
    }
  }, [primaryB2BId, profileStatus]);

  const handleStatusChange = () => {
    dispatch(updateLoadingDetails({ isLoading: true }));
    mutate();
    setProfileStatusChangeClicked(false);
  };

  const userName = businessDetails?.legalBusinessName || "User";

  return (
    <PageLayout
      title="My Profile"
      isBottom={false}
      onBack={() => navigate("/dashboard")}
    >
      <div className="flex flex-col items-center pl-4 pr-4 pb-20">
        <Card className="w-full rounded-xl overflow-hidden mt-4 shadow mb-0 p-4">
          {/* Profile Header */}
          <div className="flex items-center justify-start gap-4">
            <Avatar className="h-16 w-16 border-4 border-white shadow-lg">
              <AvatarImage
                src="https://cdn3.iconfinder.com/data/icons/hexagon-office-business-set-2/153/81-512.png"
                alt={userName}
              />
              <AvatarFallback className="bg-[#09A0DC] text-white text-2xl font-bold">
                {userName.charAt(0)}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1">
              <h2 className="text-xl font-semibold text-[#042A2F]">
                {userName}
              </h2>

              <div className="flex gap-6 mt-3">
                <button
                  onClick={() => setIsEdit(true)}
                  className="flex items-center text-[#175A60] text-sm font-medium"
                >
                  <span>Edit Profile</span>
                </button>

                <button
                  onClick={() => setProfileStatusChangeClicked(true)}
                  className={`flex items-center text-sm font-medium ${
                    currentStatus === "ACTIVE"
                      ? "text-red-600"
                      : "text-green-600"
                  }`}
                >
                  <span>
                    {currentStatus === "ACTIVE" ? "Deactivate" : "Activate"}
                  </span>
                </button>
              </div>
            </div>
          </div>

          <EditProfileV2 drawerState={isEdit} setDrawerState={setIsEdit} />
          <ProfileStatusChange
            actionName={currentStatus === "ACTIVE" ? "deactivate" : "activate"}
            drawerState={profileStatusChangeClicked}
            onOpenChange={handleStatusChange}
            cancleHandle={() => setProfileStatusChangeClicked(false)}
          />

          <Separator className="my-4" />

          {/* Business Details */}
          <h3 className="text-lg font-bold text-[#042A2F] mb-3">
            Business Details
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <div>
                <p className="text-[#515151]">Legal Business Name</p>
                <p className="font-semibold">
                  {businessDetails?.legalBusinessName || "-"}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[#515151]">Brand Name</p>
                <p className="font-semibold">
                  {businessDetails?.brandName || "-"}
                </p>
              </div>
            </div>
            <div className="flex justify-between">
              <div>
                <p className="text-[#515151]">Contact Number</p>
                <p className="font-semibold">
                  +91 {businessDetails?.contactNumber || "-"}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[#515151]">Business Type</p>
                <p className="font-semibold">
                  {businessDetails?.businessType || "-"}
                </p>
              </div>
            </div>
            <div>
              <p className="text-[#515151]">B2B ID</p>
              <p className="font-semibold">{primaryB2BId?.b2bId || "-"}</p>
            </div>
          </div>

          <Separator className="my-4" />

          {/* PAN */}
          <h3 className="text-lg font-bold text-[#042A2F] mb-3">PAN Details</h3>
          <div className="flex justify-between text-sm">
            <div>
              <p className="text-[#515151]">PAN Number</p>
              <p className="font-semibold">{panValidation?.panNumber || "-"}</p>
            </div>
            <div className="text-right">
              <p className="text-[#515151]">Name on PAN</p>
              <p className="font-semibold">
                {panValidation?.nameOnCard || "-"}
              </p>
            </div>
          </div>

          <Separator className="my-4" />

          {/* Primary Business Identifier */}
          <h3 className="text-lg font-bold text-[#042A2F] mb-3">
            Primary Business Identifier
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <div>
                <p className="text-[#515151]">Document Type</p>
                <p className="font-semibold">
                  {businessIdentifier?.priDocumentType || "-"}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[#515151]">Document ID</p>
                <p className="font-semibold">
                  {businessIdentifier?.priDocumentId || "-"}
                </p>
              </div>
            </div>
            <div>
              <p className="text-[#515151]">Name as per Document</p>
              <p className="font-semibold">
                {businessIdentifier?.priRegisteredName || "-"}
              </p>
            </div>
          </div>

          {/* Other Identifier (if exists) */}
          {businessIdentifier?.othDocumentType &&
            businessIdentifier.othDocumentType !== "-" && (
              <>
                <Separator className="my-4" />
                <h3 className="text-lg font-bold text-[#042A2F] mb-3">
                  Other Business Identifier
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <div>
                      <p className="text-[#515151]">Document Type</p>
                      <p className="font-semibold">
                        {businessIdentifier.othDocumentType}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[#515151]">Document ID</p>
                      <p className="font-semibold">
                        {businessIdentifier.othDocumentId}
                      </p>
                    </div>
                  </div>
                  <div>
                    <p className="text-[#515151]">Name as per Document</p>
                    <p className="font-semibold">
                      {businessIdentifier.othRegisteredName}
                    </p>
                  </div>
                </div>
              </>
            )}

          <Separator className="my-4" />

          {/* Address */}
          <h3 className="text-lg font-bold text-[#042A2F] mb-3">Address</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <div>
                <p className="text-[#515151]">Address Type</p>
                <p className="font-semibold">{address?.addressType || "-"}</p>
              </div>
              <div className="text-right">
                <p className="text-[#515151]">Address Line 1</p>
                <p className="font-semibold">{address?.addressLine1 || "-"}</p>
              </div>
            </div>
            <div className="flex justify-between">
              <div>
                <p className="text-[#515151]">Address Line 2</p>
                <p className="font-semibold">{address?.addressLine2 || "-"}</p>
              </div>
              <div className="text-right">
                <p className="text-[#515151]">City</p>
                <p className="font-semibold">{address?.city || "-"}</p>
              </div>
            </div>
            <div className="flex justify-between">
              <div>
                <p className="text-[#515151]">State</p>
                <p className="font-semibold">{address?.state || "-"}</p>
              </div>
              <div className="text-right">
                <p className="text-[#515151]">Country / PIN</p>
                <p className="font-semibold">
                  {address?.country || "-"} / {address?.pincode || "-"}
                </p>
              </div>
            </div>
          </div>

          <Separator className="my-4" />

          {/* Bank Account */}
          <h3 className="text-lg font-bold text-[#042A2F] mb-3">
            Bank Account
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <div>
                <p className="text-[#515151]">Account Type</p>
                <p className="font-semibold">
                  {bankAccountDetails?.typeOfAccount || "-"}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[#515151]">IFSC Code</p>
                <p className="font-semibold">
                  {bankAccountDetails?.ifsc || "-"}
                </p>
              </div>
            </div>
            <div>
              <p className="text-[#515151]">Account Number</p>
              <p className="font-semibold">
                {bankAccountDetails?.accountNumber || "-"}
              </p>
            </div>
            <div>
              <p className="text-[#515151]">Beneficiary Name</p>
              <p className="font-semibold">
                {bankAccountDetails?.beneficiaryName || "-"}
              </p>
            </div>
          </div>

          <Separator className="my-4" />

          {/* Other Details */}
          <h3 className="text-lg font-bold text-[#042A2F] mb-3">
            Other Details
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <div>
                <p className="text-[#515151]">Alternate Contact</p>
                <p className="font-semibold">
                  {otherDetails?.alternateContNum || "-"}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[#515151]">Primary Email</p>
                <p className="font-semibold">
                  {otherDetails?.secondaryEmail || "-"}
                </p>
              </div>
            </div>
            <div className="flex justify-between">
              <div>
                <p className="text-[#515151]">CIN</p>
                <p className="font-semibold">{otherDetails?.cin || "-"}</p>
              </div>
              <div className="text-right">
                <p className="text-[#515151]">DIN</p>
                <p className="font-semibold">{otherDetails?.din || "-"}</p>
              </div>
            </div>
          </div>
        </Card>

        <BBPSNPSTFooter />
      </div>
    </PageLayout>
  );
};

export default Profile;
