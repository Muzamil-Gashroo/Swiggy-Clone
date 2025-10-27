// src/apiConfig.js

// Base URL for all APIs (use environment variable later)

const BASE_URL = "http://localhost:5000";

const BASE_URL2 = "http://localhost:8080"


// All endpoints in one place


export const API = {

  
  TOP_RESTAURANTS: `${BASE_URL}/top-restaurant-chains`,

  CATEGORIES: `${BASE_URL}/categories`,
  
  USER_LOGIN: `${BASE_URL2}/api/login`,

  USER_SIGNUP: `${BASE_URL2}/api/signup`,
  
  BACKEND_IMAGES: `${BASE_URL}/images/`,

  MENU_BY_RESTAURANT: `${BASE_URL2}/menu`, // Base endpoint
  GET_MENU_BY_ID: (id) => `${BASE_URL2}/menu/${id}`, // Helper for specific restaurant menu
 

  // MENU_BY_RESTAURANT: `${BASE_URL2}/menu`, 
  

};
