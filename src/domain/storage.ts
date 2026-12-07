import {State} from './types';import {seed} from './seed';
const KEY='shopflow-v1';
export function load():State{try{const raw=localStorage.getItem(KEY);return raw?JSON.parse(raw) as State:seed();}catch{return seed();}}
export function persist(s:State){localStorage.setItem(KEY,JSON.stringify(s));}
