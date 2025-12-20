# TAM de Julien

## 💬 Overview


A lightweight Progressive Web Application (PWA) that displays upcoming departure times from selected transit stops.

This application utilizes public transportation data available [here](https://data.montpellier3m.fr/dataset/offre-de-transport-tam-en-temps-reel).
The public data is provided under the [Open Data Commons Open Database License (ODbL)](http://opendefinition.org/licenses/odc-odbl/).

## ⚙️ Technical Stack

- Vue.js 3
- TypeScript
- Vite
- PWA capabilities

### Local Development

```bash
# Install dependencies
pnpm install

# Start development server
pnpm run dev
```

For local network access (testing on mobile devices):
```bash
pnpm run dev-expose
```

### Production Build

```bash
pnpm run build
```

The compiled application will be generated in the `dist/` directory.

___

## 📜 LICENSE


This project is licensed under the GNU General Public License v3.0 (GPL-3.0). This is a strong copyleft license that requires anyone who distributes the code or derivative works to make the source available under the same terms.

### Key GPL Obligations:

1. **Source Code Distribution**: If you distribute this software, you must also make the complete source code available.

2. **License Preservation**: Any modified versions you distribute must be licensed under the GPL v3.0.

3. **Changes Documentation**: You must document any changes you make to the software with clear dates and descriptions.

4. **No Additional Restrictions**: You cannot impose any further restrictions on recipients' exercise of the rights granted by the license.

5. **Inclusion of License**: When distributing the software, you must include a copy of the GPL v3.0 license.

6. **Patent Rights**: The GPL v3.0 includes explicit patent license provisions to protect users from patent claims.

For the complete license text, please see the [LICENSE](LICENSE) file in this repository or visit [https://www.gnu.org/licenses/gpl-3.0.html](https://www.gnu.org/licenses/gpl-3.0.html).

