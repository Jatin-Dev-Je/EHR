// Axios client for Oracle FHIR
import axios from 'axios';

const fhirClient = axios.create({
  baseURL: process.env.FHIR_API_URL,
});

export default fhirClient;
