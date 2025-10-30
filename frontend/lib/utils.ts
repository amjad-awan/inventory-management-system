import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import axios from "axios";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


const CLIENT = axios.create({
  baseURL: "http://localhost:8000/api", // your Laravel API base URL
});

export {CLIENT};
