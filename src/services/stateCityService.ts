import httpClient from "../interceptor/httpClient";
import { STATE_CITY_ENPOINTS } from "../environments/endpoint";
import stringSimilarity from "string-similarity";

function normalizeText(text: string): string {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export interface PincodeRes {
  Name: string;
  Description: string;
  BranchType: string;
  DeliveryStatus: string;
  Circle: string;
  District: string;
  Division: string;
  Region: string;
  Block: string;
  State: string;
  Country: string;
  Pincode: string;
}

const stateCityService = {
  getStateByCountry: async (country: string = "India") => {
    const response = await httpClient.post(STATE_CITY_ENPOINTS.getState, {
      country,
    });
    return response.data;
  },

  getCityByState: async (country: string = "India", state: string) => {
    const response = await httpClient.get(
      STATE_CITY_ENPOINTS.getCity + `/q?country=${country}&state=${state}`,
    );
    console.log(response.data.data);
    const uniqueNormalizedPlaces = [
      ...new Set(response.data.data.map(normalizeText)),
    ];
    return { ...response.data, data: uniqueNormalizedPlaces };
  },

  validatePincode: async (pincode: string, selectedCity: string) => {
    try {
      const response = await fetch(
        STATE_CITY_ENPOINTS.validatePincode + `/${pincode}`,
      );

      const data = await response.json();

      if (data[0]?.PostOffice) {
        const cities: PincodeRes[] = data[0].PostOffice;

        const isFindCity = cities.find((city: PincodeRes) => {
          const blockMatch = stringSimilarity.compareTwoStrings(
            city.Block.toLowerCase(),
            selectedCity.toLowerCase(),
          );

          const districtMatch = stringSimilarity.compareTwoStrings(
            city.District.toLowerCase(),
            selectedCity.toLowerCase(),
          );

          const nameMatch = stringSimilarity.compareTwoStrings(
            city.Name.toLowerCase(),
            selectedCity.toLowerCase(),
          );

          console.log("Block Similarity:", blockMatch);
          console.log("District Similarity:", districtMatch);
          console.log("Name Similarity:", districtMatch);

          // ✅ 70% match condition
          return blockMatch >= 0.7 || districtMatch >= 0.7 || nameMatch >= 0.7;
        });

        return !!isFindCity; // true if found, false if not
      }

      return false;
    } catch (error) {
      console.error("Pincode validation error:", error);
      return false;
    }
  },
};

export default stateCityService;
