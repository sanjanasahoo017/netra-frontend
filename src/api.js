import axios from 'axios';

const API = axios.create({
  baseURL: 'http://10.36.227.87:3000/api',
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export const signup = (data) => API.post('/auth/signup', data);
export const login = (data) => API.post('/auth/login', data);
export const getMySites = () => API.get('/sites/my-sites');
export const createSite = (data) => API.post('/sites/create', data);
export const savePage = (data) => API.post('/sites/save-page', data);
export const getSiteById = (siteId) => API.get(`/sites/id/${siteId}`);
export const publishSite = (siteId, pageSlug) => API.post(`/sites/publish/${siteId}`, { pageSlug });
export const uploadMedia = (formData, siteId) => API.post(`/media/upload?siteId=${siteId}`, formData);
export const getMedia = (siteId) => API.get(`/media/all?siteId=${siteId}`);
export const deleteMedia = (publicId, mediaId) => API.delete('/media/delete', { data: { publicId, mediaId } });
export const deletePage = (siteId, pageId) => API.delete(`/sites/${siteId}/pages/${pageId}`);
export const restorePage = (siteId, pageId) => API.patch(`/sites/${siteId}/pages/${pageId}/restore`);
export const permanentDeletePage = (siteId, pageId) => API.delete(`/sites/${siteId}/pages/${pageId}/permanent`);
export const getTrash = (siteId) => API.get(`/sites/${siteId}/trash`);