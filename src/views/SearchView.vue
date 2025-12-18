<template>
    <main class="search-container">
        <v-autocomplete
            :filter-keys="['title', 'raw.abbr']"
            :items="states"
            item-title="name"
            label="State"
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
import { useRouter } from 'vuetify/lib/composables/router';

@Component({})
export default class SearchView extends Vue {
    private router = useRouter();
    private states = [
        { name: 'Florida', abbr: 'FL' },
        { name: 'Georgia', abbr: 'GA' },
        { name: 'Nebraska', abbr: 'NE' },
        { name: 'California', abbr: 'CA' },
        { name: 'New York', abbr: 'NY' },
    ];

    private ui = {
        overlay : false
    }

    private goTo(target : string) : void{
        this.router!.push({ name: target });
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
