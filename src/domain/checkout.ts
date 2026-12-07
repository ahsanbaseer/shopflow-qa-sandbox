import {Address} from './types';
export function validateCustomer(a:Address){if(!a.first.trim()||!a.last.trim())throw Error('First and last names are required.');if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.email))throw Error('Enter a valid email address.');}
export function validateAddress(a:Address){if(!a.address.trim()||!a.city.trim())throw Error('Shipping address and city are required.');if(!/^\d{5}$/.test(a.postal))throw Error('Postal code must contain exactly five digits.');}
