import { defineStore } from 'pinia';
import type TamRouteEntity from "@/entities/TamRouteEntity.ts";
import {ref} from "vue";


export const useRouteStore = defineStore('route', () =>{
    const routes = ref(new Map<string, TamRouteEntity[]>());

    function setRoutes(rawRoutes : TamRouteEntity[]) {
        routes.value.clear();
        rawRoutes.forEach((route) => {
            let r = routes.value;
            if (r.has(route.line)) {
                r.get(route.line)?.push(route)
            } else {
                r.set(route.line, [route]);
            }
        })
    }

    return {routes, setRoutes};
});

