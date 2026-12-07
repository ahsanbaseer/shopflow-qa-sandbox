import {discountFor} from './discounts';import {Line,Totals} from './types';
export const money=(c:number)=>`$${(c/100).toFixed(2)}`;
export function totals(lines:Line[],code=''):Totals{const subtotal=lines.reduce((sum,l)=>sum+l.product.price*l.quantity,0);const discount=discountFor(code,subtotal);const net=subtotal-discount;const shipping=net===0||net>=10000?0:500;const tax=Math.round(net*5/100);return {subtotal,discount,shipping,tax,total:net+shipping+tax};}
