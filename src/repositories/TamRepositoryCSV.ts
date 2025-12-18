import type TamRepository from "@/repositories/TamRepository.ts";
import type TamRouteEntity from "@/entities/TamRouteEntity.ts";
import Papa from 'papaparse';


const TAM_DATA_URL = "public/data/tam.csv";
const LINE_DETAILS_DATA_URL = "public/data/routes.csv";

export default class TamRepositoryCSV implements TamRepository {
    async getRoutesByDeparture(departure: string): Promise<TamRouteEntity[]> {
        const dataWithoutColor = await new Promise<TamRouteEntity[]>((resolve, reject) => {
            Papa.parse(TAM_DATA_URL, {
                download: true,
                header: true,
                dynamicTyping: true,
                skipEmptyLines: true,
                complete: (results) => {
                    const filteredData = results.data.filter((value: any) => value.stop_name === departure)
                    const routes: TamRouteEntity[] = filteredData.map((value: any) => {
                        return {
                            direction: value.trip_headsign,
                            line: value.route_short_name,
                            delay: value.delay_sec,
                            color: ""
                        }
                    })
                    resolve(routes);
                },
                error: (err) => {
                    reject(err);
                }
            });
        });

        for (const route of dataWithoutColor) {
            route.color = await this.getColor(route.line);
        }

        return dataWithoutColor;
    }

    private getColor(line : string) : Promise<string> {
        return new Promise<string>((resolve, reject) => {
            Papa.parse(LINE_DETAILS_DATA_URL, {
                download: true,
                header: true,
                dynamicTyping: true,
                skipEmptyLines: true,
                complete: (results) => {
                    const filteredData : any[] = results.data.filter((value: any) => value.route_id === line)
                    if (filteredData.length > 0){
                        resolve(filteredData[0].route_color);
                    } else {
                        reject(`Line ${line} not found.`);
                    }
                },
                error: (err) => {
                    reject(err);
                }
            });
        });
    }

    /**********************************************************************************************/

    async getALlDepartures(): Promise<string[]> {
        return await new Promise<string[]>((resolve, reject) => {
            Papa.parse(TAM_DATA_URL, {
                download: true,
                header: true,
                dynamicTyping: true,
                skipEmptyLines: true,
                complete: (results) => {
                    const allStopWithDuplicate = results.data.map((value: any) => value.stop_name)
                    const uniqueStops = [...new Set(allStopWithDuplicate)];
                    resolve(uniqueStops);
                },
                error: (err) => {
                    reject(err);
                }
            });
        });
    }


}
