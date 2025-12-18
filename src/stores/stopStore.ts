import {defineStore} from 'pinia';
import {ref} from "vue";
import TamRepositoryCSV from "@/repositories/TamRepositoryCSV.ts";
import {LOCAL_STORAGE_KEY_ACTUAL_STOP} from "@/Settings.ts";
import {useRouteStore} from "@/stores/routeStore.ts";

export const useStopStore = defineStore('stop', () => {
    const stops = ref([] as string[]);
    let actual = ref("");

    async function init() {
        actual.value = localStorage.getItem(LOCAL_STORAGE_KEY_ACTUAL_STOP) || "";
        if (actual.value !== "") {
            await loadRoutesFromActualStop()
        }
    }

    async function load() {
        try{
            stops.value = await new TamRepositoryCSV().getALlDepartures();
        }catch (e) {
            console.error(e)
        }
    }

    async function setActual(stop : string) {
        if (stop !== actual.value) {
            actual.value = stop;
            localStorage.setItem(LOCAL_STORAGE_KEY_ACTUAL_STOP, stop);
            await loadRoutesFromActualStop();
        }
    }

    async function loadRoutesFromActualStop() {
        const routes = await new TamRepositoryCSV().getRoutesByDeparture(actual.value);
        useRouteStore().setRoutes(routes);
    }

    return {stops, actual, load,setActual, init};
})
