// Patient service: search, detail, mock CRUD
import fhirClient from '@/lib/fhirClient';
import mockClient from '@/lib/mockClient';

export async function searchPatients(name: string) {
  // Use FHIR or mock client
}

export async function getPatientDetail(id: string) {
  // Use FHIR or mock client
}

export async function createPatient(data: any) {
  // Use mock client
}
