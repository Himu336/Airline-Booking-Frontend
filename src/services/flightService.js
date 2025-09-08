import axios from 'axios';
import { API_FLIGHT_URL } from './apiConfig';

const API_BASE_URL = API_FLIGHT_URL;

export const searchFlights = async ({ from, to, departureDate, returnDate, tripType }) => {
  try {
    let url = `${API_BASE_URL}/flights?trips=${from}-${to}`;
    if (departureDate) {
      url += `&departureDate=${departureDate}`;
    }
    if (tripType === 'round-trip' && returnDate) {
      url += `&returnDate=${returnDate}`;
    }
    console.log('Flight search URL:', url);
    const response = await axios.get(url);
    console.log('Flight search response:', response.data);
    return response.data.data;
  } catch (error) {
    console.error('There was a problem with your axios operation:', error);
    throw error;
  }
};