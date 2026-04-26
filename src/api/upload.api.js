import client from './client.js'; export const uploadAPI = { image: (formData) => client.post('/upload', formData) };
