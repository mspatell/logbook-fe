import axios from 'axios';

const { REACT_APP_API_BASE_URL: url } = process.env;

if (!url) throw new Error('REACT_APP_API_BASE_URL is not defined');
if (!['https:', 'http:'].includes(new URL(url).protocol)) throw new Error('Invalid API URL protocol');

const client = axios.create({ baseURL: url.replace(/\/+$/, '') });

export default client;
