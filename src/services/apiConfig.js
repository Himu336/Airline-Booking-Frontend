// Centralized API endpoint configuration for local/dev/prod (Railway)

export const API_AUTH_URL = import.meta.env.VITE_API_AUTH_URL || 'https://airline-api-gateway.onrender.com/api/v1';
export const API_BOOKING_URL = import.meta.env.VITE_API_BOOKING_URL || 'https://airline-booking-service.onrender.com/api/v1';
export const API_FLIGHT_URL = import.meta.env.VITE_API_FLIGHT_URL || 'https://airline-flights-service.onrender.com/api/v1';


