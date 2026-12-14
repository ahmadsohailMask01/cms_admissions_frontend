import axios from 'axios';

function getSupportBaseUrl() {
  const envUrl =
    process.env.REACT_APP_SUPPORT_API_BASE_URL ||
    process.env.NEXT_PUBLIC_SUPPORT_API_BASE_URL ||
    'http://localhost:4070';
  return envUrl.replace(/\/$/, '');
}

function getAuthToken() {
  if (typeof window === 'undefined') return null;
  return (
    sessionStorage.getItem('token') ||
    localStorage.getItem('token') ||
    sessionStorage.getItem('jwt') ||
    localStorage.getItem('jwt') ||
    null
  );
}

const api = axios.create({
  timeout: 60000,
});

api.interceptors.request.use((config) => {
  config.baseURL = `${getSupportBaseUrl()}/api`;
  const token = getAuthToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export async function createSupportTicket(formValues, files = []) {
  const formData = new FormData();
  formData.append('name', formValues.name || '');
  formData.append('designation', formValues.designation || '');
  formData.append('locationUnit', formValues.locationUnit || '');
  formData.append('description', formValues.description || '');
  formData.append('sourceApplication', formValues.sourceApplication || 'lms');
  formData.append('sourceModule', formValues.sourceModule || 'LMS');
  formData.append('sourceSubmodule', formValues.sourceSubmodule || 'Admissions');
  if (formValues.sourcePath) {
    formData.append('sourcePath', formValues.sourcePath);
  }

  files.forEach((file) => {
    if (file?.isScreenshot) {
      formData.append('screenshot', file, file.name || 'screenshot.png');
    } else {
      formData.append('attachments', file, file.name);
    }
  });

  const response = await api.post('/tickets', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
}

export async function fetchMyTickets(params = {}) {
  const response = await api.get('/tickets/mine', { params });
  return response.data;
}

/** Autocomplete by ticket number (SUP-YYYY-######), not numeric id. */
export async function suggestMyTickets(params = {}) {
  const response = await api.get('/tickets/mine/suggest', {
    params: {
      q: params.q || params.search || params.ticketNumber || '',
      limit: params.limit || 10,
    },
  });
  return response.data;
}

export async function fetchMyTicket(ticketId) {
  const response = await api.get(`/tickets/${ticketId}`);
  return response.data;
}

export function getAttachmentUrl(ticketId, attachmentId) {
  return `${getSupportBaseUrl()}/api/tickets/${ticketId}/attachments/${attachmentId}`;
}

export async function downloadAttachment(ticketId, attachmentId, filename) {
  const response = await api.get(`/tickets/${ticketId}/attachments/${attachmentId}`, {
    responseType: 'blob',
  });
  const blob = response.data;
  const objectUrl = window.URL.createObjectURL(blob);
  
  if (filename) {
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => window.URL.revokeObjectURL(objectUrl), 1000);
  }
  
  return { blob, objectUrl };
}

export { getSupportBaseUrl, getAuthToken };
export default api;
