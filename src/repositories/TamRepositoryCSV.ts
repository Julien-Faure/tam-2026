import type TamRepository from "@/repositories/TamRepository.ts";
import type TamRouteEntity from "@/entities/TamRouteEntity.ts";
import Papa from 'papaparse';


const DATA_URL = "public/data/tam.csv";
export default class TamRepositoryCSV implements TamRepository {
    getRoutesByDepartureAndDirection(departure: string, direction: string): Promise<TamRouteEntity[]> {
        return new Promise<TamRouteEntity[]>((resolve, reject) => {
            Papa.parse(DATA_URL, {
                download: true,
                header: true,
                dynamicTyping: true,
                skipEmptyLines: true,
                complete: (results) => {
                    const filteredData = results.data.filter((value : any) => value.stop_name === departure && value.trip_headsign === direction)
                    const routes : TamRouteEntity[] = filteredData.map((value : any) => {
                        return {
                            direction: value.trip_headsign,
                            line: value.route_short_name,
                            delay: value.delay_sec,
                        }
                    })
                    resolve(routes);
                },
                error: (err) => {
                    reject(err);
                }
            });
        });
    }

    getRoutesByDeparture(departure: string): Promise<TamRouteEntity[]> {
        return new Promise<TamRouteEntity[]>((resolve, reject) => {
            Papa.parse(DATA_URL, {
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
                        }
                    })
                    resolve(routes);
                },
                error: (err) => {
                    reject(err);
                }
            });
        });
    }


}
