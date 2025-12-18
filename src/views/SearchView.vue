<template>
    <v-container>
        <v-row
            align="start"
            no-gutters
        >
            <v-col>
                <v-autocomplete
                    :items="stops"
                    label="Stop"
                    @update:modelValue="select"
                />
            </v-col>
        </v-row>
        <v-row
            align="center"
            no-gutters
        >
            <v-col>
                <h2>Historique</h2>
                <v-list
                    :items="history"
                    @click:select="(item) => select(item.id)"
                />
            </v-col>
        </v-row>

        <v-fab
            icon="mdi-close"
            variant="elevated"
            color="red"
            size="large"
            :style="{ position: 'fixed', bottom: '16px', right: '16px' }"
            @click="goTo('home')"
        />
    </v-container>
</template>

<script lang="ts">
import {Vue, Component} from 'vue-facing-decorator';
import {useRouter} from 'vuetify/lib/composables/router';
import {useStopStore} from "@/stores/stopStore.ts";

@Component({})
export default class SearchView extends Vue {
    private router = useRouter();
    private store = useStopStore();
    private stops: string[] = [];

    private history: string[] = []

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
        this.stops = this.store.stops;
        this.history = this.store.history;
    }

    private select(stop: string): void {
        console.log(`He want ${stop}`)
        this.store.setActual(stop)
            .then(() => {
                this.goTo("home");
            })
            .catch(reason => {
                console.error(`Unable to select stop '${stop}' : ${reason}`);
            });
    }

    private goTo(target: string): void {
        this.router!.push({name: target});
    }
}
</script>

<style scoped>


h2 {
    text-align: center;
}

</style>
