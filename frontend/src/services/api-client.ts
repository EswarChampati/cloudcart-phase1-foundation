import axios from "axios";

const createApiClient = (baseURL: string) => {
  return axios.create({
    baseURL,
    timeout: 10000,
    headers: {
      "Content-Type": "application/json"
    }
  });
};

export const userApi = createApiClient(
  import.meta.env.VITE_USER_API_URL
);

export const productApi = createApiClient(
  import.meta.env.VITE_PRODUCT_API_URL
);

export const orderApi = createApiClient(
  import.meta.env.VITE_ORDER_API_URL
);

export const paymentApi = createApiClient(
  import.meta.env.VITE_PAYMENT_API_URL
);