<template>
    <main class="search-container">
        <v-autocomplete
            :filter-keys="['title', 'raw.abbr']"
            :items="states"
            label="State"
            @update:modelValue="select"
        />
        <v-fab
            icon="mdi-close"
            variant="elevated"
            color="red"
            size="large"
            :style="{ position: 'fixed', bottom: '16px', right: '16px' }"
            @click="goTo('home')"
        />
    </main>
</template>

<script lang="ts">
import {Vue, Component} from 'vue-facing-decorator';
import {useRouter} from 'vuetify/lib/composables/router';
import {useStopStore} from "@/stores/stopStore.ts";
import TamRepositoryCSV from "@/repositories/TamRepositoryCSV.ts";
import {useRouteStore} from "@/stores/routeStore.ts";

@Component({})
export default class SearchView extends Vue {
    private router = useRouter();
    private store = useStopStore();
    private states: string[] = [];

    private ui = {
        overlay: false
    }

    private mounted() {
        this.refreshUi()
            .catch(reason => {
                console.error(`Unable to load UI : ${reason}`);
            });
    }

    private async refreshUi(): Promise<void> {
        await this.store.load();
        this.states = this.store.stops;
    }

    private select(stop: string): void {
        console.log(`He want ${stop}`)
        this.store.actual = stop;
        new TamRepositoryCSV().getRoutesByDeparture(stop)
            .then(value => {
                console.log(value);
                useRouteStore().setRoutes(value);
                this.goTo("home");
            })
            .catch(console.error);
    }

    private goTo(target: string): void {
        this.router!.push({name: target});
    }
}
</script>

<style scoped>

.search-container {
    width: 100vw;
    height: 100vh;
    background-color: white;
}

</style>
