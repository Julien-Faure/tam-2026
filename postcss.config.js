/** @type {import('postcss-load-config').Config} */
import postcssNested from 'postcss-nested'
import {purgeCSSPlugin} from '@fullhuman/postcss-purgecss'

// Useful for test
const enable = true;

export default {
    plugins: [
        postcssNested(),
        enable ? purgeCSSPlugin({
            content: [
                './index.html',
                './src/**/*.{vue,ts,tsx,js,jsx}',
            ],
            rejected: false,
            defaultExtractor: (content) => {
                const broadMatches = content.match(/[^<>"'`\s]*[^<>"'`\s:]/g) || []
                const innerMatches = content.match(/(?<=class=("|'))([^"']*)(?=\1)/g) || []
                return broadMatches.concat(innerMatches.flatMap(s => s.split(/\s+/)))
            },
            safelist: [
                // Vuetify core classes (preserve patterns)
                /^v-.*/,
                /^text-.*/,
                /^bg-.*/,
                /^ma?[xytrbl]?-[0-9]+$/,
                /^pa?[xytrbl]?-[0-9]+$/,
                /^d-[a-z-]+$/,
                /^flex-.*/,
                /^justify-.*/,
                /^align-.*/,
                /^fill-.*/,
                /^data-.*/,
                /^navbar-.*/,
                /^cursor-.*/,
                /^opacity-.*/,
                // IACA
                /^iaca-.*/,
                // MDI icon classes
                'mdi',
                // Others
                'selected',
            ],
        }) : undefined,
    ],
}
