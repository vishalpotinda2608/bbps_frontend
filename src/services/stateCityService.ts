import httpClient from "../interceptor/httpClient";
import { STATE_CITY_ENPOINTS } from "../environments/endpoint";
function normalizeText(text: string): string {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

const stateCityService = {
  getStateByCountry: async (country: string = "India") => {
    const response = await httpClient.post(STATE_CITY_ENPOINTS.getState, {
      country,
    });
    return response.data;
  },

  getCityByState: async (country: string = "India", state: string) => {
    const response = await httpClient.get(STATE_CITY_ENPOINTS.getCity+`/q?country=${country}&state=${state}`);
    console.log(response.data.data);
    const uniqueNormalizedPlaces = [
      ...new Set(response.data.data.map(normalizeText)),
    ];
    return { ...response.data, data: uniqueNormalizedPlaces };
  },
};

export default stateCityService;
