import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import axios from "axios";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


const CLIENT = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URI, 
});

export {CLIENT};
