import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// baseURL Test Cases:
//  * window.location.origin
//  * subdomain.domain.com
//  * localhost:3000
export const getHost = (baseURL?: string) => {
  let { origin } = window.location
  const trailingBackSlash = /\/$/g.test(origin) ? "" : "/"
  const baseURL_ = `${origin}${trailingBackSlash}${baseURL}`
  return baseURL_
}