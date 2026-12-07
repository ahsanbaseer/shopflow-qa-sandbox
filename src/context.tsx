import {createContext,useContext} from 'react';import {State,Role} from './domain/types';
export type AppContext={state:State;update:(fn:(s:State)=>State)=>void;role:Role|null;login:(r:Role|null,remember?:boolean)=>void;notice:(s:string)=>void};
export const Context=createContext<AppContext|null>(null);
export function useShop(){const c=useContext(Context);if(!c)throw Error('Missing app context');return c;}
