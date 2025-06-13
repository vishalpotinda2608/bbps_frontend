import React, { useState, useEffect } from "react";
import PageLayout from "../components/PageLayout";
import { useToast } from "@/hooks/use-toast";
import SearchForm from "../components/search/SearchForm";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setSuppliers } from "@/store/slices/supplierSlice";
import {
  setSearchResults,
} from "@/store/slices/searchSlice";
import { useNavigate } from "react-router-dom";
import searchService, { SearchSupplier } from "@/services/api/searchSupplier";



const Search = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { suppliers } = useAppSelector((state) => state.supplier);
  const { searchTerm, searchResults, isSearching } = useAppSelector(
    (state) => state.search
  );

  // Initialize suppliers in Redux store
  useEffect(() => {
    if (suppliers.length === 0) {
      dispatch(setSuppliers([]));
    }
  }, [dispatch, suppliers.length]);

  const handleSearch = async (identifier: string, supplierId: string) => {
    console.log(identifier, supplierId);
    const searchSupplier: SearchSupplier = {
      searchType: identifier,
      value: supplierId,
    };

    await searchService
      .searchSupplier(searchSupplier)
      .then((res) => {
        console.log(res)
        dispatch(setSearchResults([res]))
      })
      .catch((error) => {
        console.log(error);
      });

  };

  const mapSupplierDetails=async(supplierDetails)=>{
    console.log(supplierDetails)
    await searchService
      .mapSupplier(supplierDetails)
      .then((res) => {
        console.log(res)
        dispatch(setSearchResults([res]))
      })
      .catch((error) => {
        console.log(error);
      });
  }
  return (
    <PageLayout
      isBottom={false}
      onBack={() => navigate("/dashboard")}
      title="Search Supplier"
    >
      <div className="flex flex-col h-full min-h-[calc(100vh-120px)]">
        <SearchForm 
        onSearch={handleSearch}
        onSearchResult={mapSupplierDetails}
         />
      </div>
    </PageLayout>
  );
};

export default Search;
