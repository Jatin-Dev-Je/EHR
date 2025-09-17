// Axios client for Postman Mock
import axios from 'axios';

const mockClient = axios.create({
  baseURL: process.env.MOCK_API_URL,
});

export default mockClient;
