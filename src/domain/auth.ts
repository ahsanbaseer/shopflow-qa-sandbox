import {Role} from './types';
export function authenticate(username:string,password:string):Role{if(username==='customer'&&password==='demo123')return 'customer';if(username==='admin'&&password==='admin123')return 'admin';throw Error('Incorrect username or password.');}
export function session():Role|null{const r=sessionStorage.getItem('shopflow-role')||localStorage.getItem('shopflow-role');return r==='customer'||r==='admin'?r:null;}
export function setSession(role:Role|null,remember=false){sessionStorage.removeItem('shopflow-role');localStorage.removeItem('shopflow-role');if(role)(remember?localStorage:sessionStorage).setItem('shopflow-role',role);}
