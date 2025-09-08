import axios from 'axios';
import { API_BOOKING_URL } from './apiConfig';

const API_BASE_URL = API_BOOKING_URL;

const getAuthHeaders = () => {
  const token = localStorage.getItem('jwt_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const createBooking = async (bookingData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/bookings`, bookingData, {
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
      },
    });
    return response.data;
  } catch (error) {
    console.error('There was a problem with your axios operation:', error);
    throw error;
  }
};

export const makePayment = async (paymentData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/bookings/payments`, paymentData, {
      headers: {
        'Content-Type': 'application/json',
        'x-idempotency-key': crypto.randomUUID(),
        ...getAuthHeaders(),
      },
    });
    return response.data;
  } catch (error) {
    console.error('There was a problem with your axios operation:', error);
    throw error;
  }
};
