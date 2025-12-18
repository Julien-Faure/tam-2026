import {defineStore} from 'pinia';
import {ref} from "vue";
import TamRepositoryCSV from "@/repositories/TamRepositoryCSV.ts";
import {LOCAL_STORAGE_KEY_ACTUAL_STOP, LOCAL_STORAGE_KEY_HISTORY_STOPS} from "@/Settings.ts";
import {useRouteStore} from "@/stores/routeStore.ts";

export const useStopStore = defineStore('stop', () => {
    const stops = ref([] as string[]);
    const history = ref([] as string[]);
    let actual = ref("");

    async function init() {
        actual.value = localStorage.getItem(LOCAL_STORAGE_KEY_ACTUAL_STOP) || "";
        if (actual.value !== "") {
            await loadRoutesFromActualStop()
        }

        let historySaved = localStorage.getItem(LOCAL_STORAGE_KEY_HISTORY_STOPS) || "[]";
        history.value.push(...JSON.parse(historySaved!));
        console.log("history init", history.value)
    }

    async function load() {
        try {
            stops.value = await new TamRepositoryCSV().getALlDepartures();
        } catch (e) {
            console.error(e)
        }
    }

    async function setActual(stop: string) {
        if (stop !== actual.value) {
            actual.value = stop;
            localStorage.setItem(LOCAL_STORAGE_KEY_ACTUAL_STOP, stop);
            await loadRoutesFromActualStop();
            addToHistory(stop)
        }
    }

    async function loadRoutesFromActualStop() {
        const routes = await new TamRepositoryCSV().getRoutesByDeparture(actual.value);
        useRouteStore().setRoutes(routes);
    }

    function addToHistory(stop: string) {
        if (history.value.includes(stop)) {
            history.value.splice(history.value.indexOf(stop), 1);
        }
        history.value.unshift(stop);
        if (history.value.length > 5) {
            history.value.pop();
        }
        localStorage.setItem(LOCAL_STORAGE_KEY_HISTORY_STOPS, JSON.stringify(history.value));
    }

    return {stops, actual, load, setActual, init, history};
})
