import {Cart,Product,Line} from './types';
export function linesFor(cart:Cart,products:Product[]):Line[]{return Object.entries(cart).flatMap(([id,quantity])=>{const product=products.find(p=>p.id===id);return product?[{product,quantity}]:[];});}
export function quantity(cart:Cart,product:Product,n:number):Cart{if(!Number.isInteger(n)||n<1)throw Error('Quantity must be at least one.');if(!product.available||n>Math.min(5,product.stock))throw Error('Quantity exceeds available stock or the five-unit limit.');return {...cart,[product.id]:n};}
export function remove(cart:Cart,id:string):Cart{const next={...cart};delete next[id];return next;}
