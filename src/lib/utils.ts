import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getAnonymizedName(fullName: string | null, role: 'client' | 'freelancer') {
  if (!fullName) return "User";
  const names = fullName.split(' ');
  const firstName = names[0] || '';
  const lastName = names[names.length - 1] || '';

  if (role === 'client') {
    // BN (First letter of first and last)
    return (firstName[0] || '') + (lastName[0] || '');
  } else {
    // RM (First letter of first and last as per example)
    // SOW says "First two letters" but example says "Rahul Mehta -> RM"
    // I will use first letter for now as per example
    return (firstName[0] || '') + (lastName[0] || '');
  }
}
