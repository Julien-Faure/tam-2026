
import { defineStore } from 'pinia';
import {ref} from "vue";
import TamRepositoryCSV from "@/repositories/TamRepositoryCSV.ts";

export const useStopStore = defineStore('stop', () => {
    const stops = ref([] as string[]);
    let actual = ref("");

    async function load() {
        try{
            const stopRetrieved =await new TamRepositoryCSV().getALlDepartures();
            stops.value = stopRetrieved;
        }catch (e) {
            console.error(e)
        }
    }

    return {stops, actual, load};
})
