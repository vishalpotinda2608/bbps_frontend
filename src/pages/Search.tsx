import React, { useState, useEffect } from "react";
import PageLayout from "../components/PageLayout";
import { useToast } from "@/hooks/use-toast";
import SearchForm from "../components/search/SearchForm";
import SavedSuppliers from "../components/search/SavedSuppliers";
import SupplierDetailsDrawer from "../components/search/SupplierDetailsDrawer";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  selectSupplier,
  setSuppliers,
  addSupplier,
} from "@/store/slices/supplierSlice";
import {
  setSearchTerm,
  setSearchResults,
  addToSearchHistory,
  setIsSearching,
} from "@/store/slices/searchSlice";
import { useNavigate } from "react-router-dom";

const MOCK_SUPPLIERS = [
  {
    id: 1,
    legalName: "Proct & Gamb Industries",
    brandName: "P&G Industries",
    contactNumber: "+91-9123456789",
    email: "aboutus@pgindia.com",
    businessLine: "FMCG",
    state: "Maharashtra",
    pin: "201014",
    status: "Active",
  },
  {
    id: 2,
    legalName: "Proct & Gamb Industries",
    brandName: "P&G Industries",
    contactNumber: "+91-9123456789",
    email: "aboutus@pgindia.com",
    businessLine: "FMCG",
    state: "Maharashtra",
    pin: "201014",
    status: "Active",
  },
];

const Search = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { suppliers } = useAppSelector((state) => state.supplier);
  const { searchTerm, searchResults, isSearching } = useAppSelector(
    (state) => state.search
  );

  const [detailsDrawerOpen, setDetailsDrawerOpen] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState<number | null>(null);
  const [savedSuppliers, setSavedSuppliers] = useState(MOCK_SUPPLIERS);
  const { toast } = useToast();

  // Initialize suppliers in Redux store
  useEffect(() => {
    if (suppliers.length === 0) {
      dispatch(setSuppliers(MOCK_SUPPLIERS));
    }
  }, [dispatch, suppliers.length]);

  const handleSearch = (identifier: string, supplierId: string) => {
    console.log(identifier,supplierId)
    dispatch(setSearchTerm(identifier || supplierId));
    dispatch(setIsSearching(true));
    dispatch(addToSearchHistory(identifier || supplierId));

    // Mock search results
    setTimeout(() => {
      dispatch(setSearchResults(MOCK_SUPPLIERS));
      dispatch(setIsSearching(false));
    }, 500);

    setSelectedSupplier(0);
    setDetailsDrawerOpen(true);
  };

  const handleSaveSupplier = () => {
    if (selectedSupplier !== null) {
      const supplierToSave = MOCK_SUPPLIERS[selectedSupplier];
      if (!savedSuppliers.some((s) => s.id === supplierToSave.id)) {
        setSavedSuppliers([...savedSuppliers, supplierToSave]);
        dispatch(addSupplier(supplierToSave));
        dispatch(selectSupplier(supplierToSave));

        toast({
          title: "Success",
          description: "Supplier details saved successfully",
        });
      }
      window.location.href = "/document-details";
    }
  };

  return (
    <PageLayout isBottom={false} onBack={() => navigate("/dashboard")} title="Search Supplier">
      <div className="flex flex-col h-full min-h-[calc(100vh-120px)]">
        <SearchForm onSearch={handleSearch} />
        {/* <div className="px-4">
          <SavedSuppliers suppliers={savedSuppliers} />
        </div> */}
        {/* <SupplierDetailsDrawer
          open={detailsDrawerOpen}
          onOpenChange={setDetailsDrawerOpen}
          onSaveSupplier={handleSaveSupplier}
        /> */}
      </div>
    </PageLayout>
  );
};

export default Search;
