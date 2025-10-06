import { useEffect, useState } from "react";
import PageLayout from "../components/PageLayout";
import SearchForm from "../components/search/SearchForm";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setSuppliers } from "@/store/slices/supplierSlice";
import {
  setIsSearch,
  setIsSkeleton,
  setSearchResults,
} from "@/store/slices/searchSlice";
import { useNavigate } from "react-router-dom";
import searchService from "@/services/api/searchSupplierService";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import { updateLoadingDetails } from "@/store/slices/LoadingSlice";

const Search = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { suppliers } = useAppSelector((state) => state.supplier);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isInviteSheetOpen, setIsInviteSheetOpen] = useState(false);
  const [requestId, setRequestId] = useState('')
  const [searchValue, setsearchValue] = useState({
    searchType: "",
    value: "",
  });
  const [inviteForm, setInviteForm] = useState({
    registeredName: "",
    countryCode: "+91",
    phoneNumber: "",
    primaryEmail: "",
  });
  const [formErrors, setFormErrors] = useState({
    registeredName: false,
    countryCode: false,
    phoneNumber: false,
    primaryEmail: false,
  });

  useEffect(() => {
    dispatch(setIsSearch(false));
  }, []);

  // Search Supplier
  const handleSearch = async (identifier: string, supplierId: string) => {
    dispatch(updateLoadingDetails({ isLoading: true }));
    const searchSupplier = {
      searchType: identifier,
      value: supplierId,
    };

    setsearchValue(searchSupplier);
    await searchService
      .searchSupplier(searchSupplier)
      .then((res: any) => {
        if (res.statusCode == 200) {
          dispatch(updateLoadingDetails({ isLoading: false }));
          dispatch(setIsSkeleton(true));
          dispatch(setIsSearch(true));
          dispatch(setSearchResults([res.data]));
          setTimeout(() => {
            dispatch(setIsSkeleton(false));
          }, 2000);
        }

        if (res.statusCode == 404 || res.statusCode == 201) {
          setRequestId(res.requestId)
          dispatch(updateLoadingDetails({ isLoading: false }));
          setIsSheetOpen(true);
        }
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        dispatch(updateLoadingDetails({ isLoading: false }));
      });
  };

  // Save Supplier
  const mapSupplierDetails = async (supplierDetails) => {
    dispatch(setIsSkeleton(false));
    dispatch(updateLoadingDetails({ isLoading: true }));
    await searchService
      .mapSupplier(supplierDetails)
      .then((res) => {
        if (res.statusCode == 200) {
          dispatch(
            updateErrorDetails({
              title: "Success",
              displayError: res.message,
              success: true,
            })
          );
          dispatch(setSearchResults([res]));
          dispatch(updateLoadingDetails({ isLoading: false }));
          navigate("/saved-supplier");
        }
         if (res.statusCode == 404) {
          dispatch(
            updateErrorDetails({
              title: "Failed",
              displayError: res.message,
              success: false,
            })
          );
          dispatch(updateLoadingDetails({ isLoading: false }));
        }
        
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // Validate form
  const validateForm = () => {
    const errors = {
      registeredName: !inviteForm.registeredName.trim(),
      countryCode: !inviteForm.countryCode.trim(),
      phoneNumber: !inviteForm.phoneNumber.trim(),
      primaryEmail: !inviteForm.primaryEmail.trim(),
    };
    setFormErrors(errors);
    return !Object.values(errors).some((error) => error);
  };

  // Invite Supplier
  const inviteSupplier = async () => {
    if (!validateForm()) {
      dispatch(
        updateErrorDetails({
          title: "Error",
          displayError: "Please fill in all required fields",
          success: false,
        })
      );
      return;
    }

    dispatch(updateLoadingDetails({ isLoading: true }));
    await searchService
      .sendInvireSupplier({...inviteForm,reqId:requestId})
      .then((res) => {
        console.log(res)
        setTimeout(() => {
          dispatch(
            updateErrorDetails({
              title: (res.statusCode==200 || res.statusCode==201) ? "Success" : "Failed",
              displayError:res.message,
              success: (res.statusCode==200 || res.statusCode==201),
            })
          );
          dispatch(updateLoadingDetails({ isLoading: false }));
        }, 3000);
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setIsInviteSheetOpen(false);
        setIsSheetOpen(false);
      });
  };

  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInviteForm((prev) => ({ ...prev, [name]: value }));
    // Clear error for the field being edited
    setFormErrors((prev) => ({ ...prev, [name]: !value.trim() }));
  };

  // Other Handler Functions
  const inviteSupplierCancel = () => {
    setIsSheetOpen(false);
  };

  const inviteFormCancel = () => {
    setIsInviteSheetOpen(false);
    // Reset form errors on cancel
    setFormErrors({
      registeredName: false,
      countryCode: false,
      phoneNumber: false,
      primaryEmail: false,
    });
  };

  // Check if all fields are filled to enable/disable Send Invite button
  const isFormValid = () => {
    return (
      inviteForm.registeredName.trim() &&
      inviteForm.countryCode.trim() &&
      inviteForm.phoneNumber.trim() &&
      inviteForm.primaryEmail.trim()
    );
  };

  return (
    <PageLayout
      isBottom={false}
      onBack={() => navigate("/dashboard")}
      title="Search Supplier"
    >
      <div className="flex flex-col h-full min-h-[calc(100vh-120px)]">
        <SearchForm
          onSearch={(identifier, supplierId) =>
            handleSearch(identifier, supplierId)
          }
          onSearchResult={(supplierDetails) =>
            mapSupplierDetails(supplierDetails)
          }
        />

        {/* Supplier Not Found Sheet */}
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger asChild></SheetTrigger>
          <SheetContent side="bottom" className="h-auto rounded-t-[16px] bg-[#fff]">
            <SheetHeader className="text-center pb-2">
              <SheetTitle className="text-left font-medium text-gray-700">
                Search Supplier Not Found!
              </SheetTitle>
            </SheetHeader>
            <p className="text-medium">Do you want to invite the supplier?</p>
            <div className="flex flex-row mt-4 gap-3">
              <Button
                onClick={inviteSupplierCancel}
                variant="outline"
                className="bg-gray-200 text-[#979797] border-[#979797] hover:bg-gray-300 rounded-[12px] h-12 w-full"
              >
                Cancel
              </Button>
              <Button
                onClick={() => setIsInviteSheetOpen(true)}
                className="bg-[#09A0DC] text-white hover:bg-[#09A0DC]/90 rounded-[12px] h-12 w-full"
              >
                Invite Supplier
              </Button>
            </div>
          </SheetContent>
        </Sheet>

        {/* Invite Supplier Form Sheet */}
        <Sheet open={isInviteSheetOpen} onOpenChange={setIsInviteSheetOpen}>
          <SheetTrigger asChild></SheetTrigger>
          <SheetContent side="bottom" className="h-auto rounded-t-[16px]" >
            <SheetHeader className="text-center pb-2">
              <SheetTitle className="text-left font-medium text-gray-700">
                Invite Supplier
              </SheetTitle>
            </SheetHeader>
            <div className="flex flex-col gap-4">
              <div>
                <Label htmlFor="countryCode" >
                  <p style={{color:'#fff'}} >Supplier Identifer</p> <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="supplierIdentifer"
                  name="supplierIdentifer"
                  value={searchValue.searchType}
                  disabled={true}
                />
              </div>
              <div>
                <Label htmlFor="countryCode">
                  {searchValue.searchType}{" "}
                  <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="documentValue"
                  name="documentValue"
                  value={searchValue.value}
                  disabled={true}
                />
              </div>
              <div>
                <Label htmlFor="registeredName">
                  Registered Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="registeredName"
                  name="registeredName"
                  value={inviteForm.registeredName}
                  onChange={handleInputChange}
                  placeholder="Enter registered name"
                  className={formErrors.registeredName ? "border-red-500" : ""}
                />
                {formErrors.registeredName && (
                  <p className="text-red-500 text-sm mt-1">
                    Registered Name is required
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="countryCode">
                  Country Code <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="countryCode"
                  name="countryCode"
                  value={inviteForm.countryCode}
                  disabled={true}
                  onChange={handleInputChange}
                  placeholder="Enter country code"
                  className={formErrors.countryCode ? "border-red-500" : ""}
                />
                {formErrors.countryCode && (
                  <p className="text-red-500 text-sm mt-1">
                    Country Code is required
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="phoneNumber">
                  Phone Number <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="phoneNumber"
                  name="phoneNumber"
                  value={inviteForm.phoneNumber}
                  onChange={handleInputChange}
                  placeholder="Enter phone number"
                  className={formErrors.phoneNumber ? "border-red-500" : ""}
                />
                {formErrors.phoneNumber && (
                  <p className="text-red-500 text-sm mt-1">
                    Phone Number is required
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="primaryEmail">
                  Primary Email <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="primaryEmail"
                  name="primaryEmail"
                  value={inviteForm.primaryEmail}
                  onChange={handleInputChange}
                  placeholder="Enter primary email"
                  className={formErrors.primaryEmail ? "border-red-500" : ""}
                />
                {formErrors.primaryEmail && (
                  <p className="text-red-500 text-sm mt-1">
                    Primary Email is required
                  </p>
                )}
              </div>
            </div>
            <div className="flex flex-row mt-4 gap-3">
              <Button
                onClick={inviteFormCancel}
                variant="outline"
                className="bg-gray-200 text-[#979797] border-[#979797] hover:bg-gray-300 rounded-[12px] h-12 w-full"
              >
                Cancel
              </Button>
              <Button
                onClick={inviteSupplier}
                disabled={!isFormValid()}
                className={`bg-[#09A0DC] text-white hover:bg-[#09A0DC]/90 rounded-[12px] h-12 w-full ${
                  !isFormValid() ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                Send Invite
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </PageLayout>
  );
};

export default Search;
