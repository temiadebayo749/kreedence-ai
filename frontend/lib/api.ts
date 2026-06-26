import axios from "axios";
import { API_BASE } from "./constants";

const API = axios.create({ baseURL: API_BASE });

export default API;
