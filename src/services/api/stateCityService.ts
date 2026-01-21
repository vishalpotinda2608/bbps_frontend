import httpClient from "../../interceptor/httpClient";
import { STATE_CITY_ENPOINTS } from "../endpoint";

const stateCityService = {
  getStateByCountry: async (country: string = "India") => {
    const response = await httpClient.post(STATE_CITY_ENPOINTS.getState, {
      country,
    });
    return response.data;
  },

   getCityByState: async (country: string = "India",state:string) => {
    const response = await httpClient.post(STATE_CITY_ENPOINTS.getCity, {
      country,
      state
    });
    return response.data;
  },
};

export default stateCityService;
