import { STATE_CITY_ENPOINTS } from "../environments/endpoint";
import httpClient from "../interceptor/httpClient";
import stringSimilarity from "string-similarity";
import { isMockMode } from "@/mock";
import { citiesForState, mockCities } from "@/mock/data";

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
  /**
   * countriesnow redirects POST /countries/states → GET /countries/states/q?country=
   * Use GET to avoid redirect issues.
   */
  getStateByCountry: async (country: string = "India") => {
    const response = await httpClient.get(
      `${STATE_CITY_ENPOINTS.getState}/q?country=${encodeURIComponent(country)}`,
    );
    return response.data;
  },

  getCityByState: async (country: string = "India", state: string) => {
    const response = await httpClient.get(
      `${STATE_CITY_ENPOINTS.getCity}/q?country=${encodeURIComponent(country)}&state=${encodeURIComponent(state)}`,
    );
    const list = Array.isArray(response.data?.data) ? response.data.data : [];
    const uniqueNormalizedPlaces = [...new Set(list.map(normalizeText))];
    return { ...response.data, data: uniqueNormalizedPlaces };
  },

  validatePincode: async (pincode: string, selectedCity: string) => {
    try {
      if (isMockMode) {
        const allCities = [
          ...new Set([
            ...Object.values(mockCities).flat(),
            ...citiesForState(""),
          ]),
        ];
        const cityOk = allCities.some(
          (c) =>
            stringSimilarity.compareTwoStrings(
              c.toLowerCase(),
              selectedCity.toLowerCase(),
            ) >= 0.7,
        );
        return cityOk && /^\d{6}$/.test(pincode);
      }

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

          return blockMatch >= 0.7 || districtMatch >= 0.7 || nameMatch >= 0.7;
        });

        return !!isFindCity;
      }

      return false;
    } catch (error) {
      console.error("Pincode validation error:", error);
      return false;
    }
  },
};

export default stateCityService;
