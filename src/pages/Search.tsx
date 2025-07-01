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
import { updateErrorDetails } from "@/store/slices/errorSlice";
import { updateLoadingDetails } from "@/store/slices/LoadingSlice";
const Search = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { suppliers } = useAppSelector((state) => state.supplier);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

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

        if (res.statusCode == 404) {
          dispatch(updateLoadingDetails({ isLoading: false }));
          setIsSheetOpen(true);
        }

        if (res.statusCode == 201) {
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

  // Save Suppplier
  const mapSupplierDetails = async (supplierDetails) => {
    dispatch(setIsSkeleton(false));
    dispatch(updateLoadingDetails({ isLoading: true }));
    await searchService
      .mapSupplier(supplierDetails)
      .then((res) => {
        setTimeout(() => {
          dispatch(
            updateErrorDetails({
              title: "Success",
              displayError: "Supplier saved sucessfully",
              success: true,
            })
          );
          dispatch(setSearchResults([res]));
          dispatch(updateLoadingDetails({ isLoading: false }));
          navigate("/saved-supplier");
        }, 3000);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  //Invite Supplier
  const inviteSupplier = async (supplierDetails) => {
    dispatch(updateLoadingDetails({ isLoading: true }));
    await searchService
      .sendInvireSupplier(supplierDetails)
      .then((res) => {
        setTimeout(() => {
          dispatch(
            updateErrorDetails({
              title: "Success",
              displayError: "Invite sent successfully",
              success: true,
            })
          );
          dispatch(updateLoadingDetails({ isLoading: false }));
        }, 3000);
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setIsSheetOpen(false);
      });
  };

  // Other Handler Function
  const inviteSupplierCancel = () => {
    setIsSheetOpen(false);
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

        {/* Invite Suppliper */}
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger asChild></SheetTrigger>
          <SheetContent side="bottom" className="h-auto rounded-t-[16px]">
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
                className="bg-gray-200 text-[#979797] border-[#979797] hover:bg-gray-300  rounded-[12px] h-12 w-full"
              >
                cancel
              </Button>
              <Button
                onClick={inviteSupplier}
                className="bg-[#09A0DC] text-white hover:bg-[#09A0DC]/90 rounded-[12px] h-12 w-full"
              >
                Invite Supplier
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </PageLayout>
  );
};

export default Search;
