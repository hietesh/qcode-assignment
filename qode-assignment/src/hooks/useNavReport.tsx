import { useState } from "react";
import type { NavReportItem, ReportItem } from "../types/nav-report-type";
import * as XLSX from 'xlsx';



export const useNavReport = () => {
    const [ navReport, setNavReport] = useState<NavReportItem | null>(null);
    const [loading,setLoading] = useState<boolean>(false);
    const [error,setError] = useState<string | null>(null);

    const fetchNavReport = async () : Promise<void> => {
        try{
            setLoading(true);
            const response = await fetch('/nav-report.xlsx');
            if(response.ok){
                const arrayBuffer = await response.arrayBuffer();
                const key = 'Historical Mutual Fund NAV of Quant Active Fund Gr';
                //Read Excel 
                if(arrayBuffer){
                    const workBook = XLSX.read(arrayBuffer);
                    const workSheet = workBook.Sheets[workBook.SheetNames[0]];
                    const json = XLSX.utils.sheet_to_json(workSheet);
                    
                    // Data Cleaning
                    if (!Array.isArray(json)) {
                       setError("Invalid data format");
                       return;
                    }
                    type RawItem = Record<string, unknown>;

                    const rawJson = json as RawItem[];
                    let peak = -Infinity;
                    const cleanedData = rawJson.reduce( (acc : ReportItem[] ,item : any,index) => {
                        if(index > 3){
                            
                            const navs = Number(item.__EMPTY);

                            if(Number.isNaN(navs)) return acc;

                            if(acc.length == 0){
                                peak = navs; 
                            }


                            peak = Math.max(peak,navs);
                            const currentItem : ReportItem = {
                                date : item[key],
                                nav : navs,
                                drawdown : navs - peak                            
                            }
                            acc.push(currentItem);
                        }
                    
                        return acc;
                    } , []);

                    const cleanDate = (date : string) : string => {
                        const match = date.match(/\d{2}-\d{2}-\d{4}/);
                        return match ? match[0] : '';
                    }

                    const finalizedData : NavReportItem = {
                        title: String((rawJson[0]?.[key]) ?? ''),
                        startDate: cleanDate(String(rawJson[1]?.[key] ?? '')),
                        endDate: cleanDate(String(rawJson[2]?.[key] ?? '')),
                        navData : cleanedData.reverse()
                    }

                    setNavReport(finalizedData);
                }
                else{
                    setError("Error While Reading the data");
                }
            }
            else{
                setError("Unable to Fetch the Nav Report");
            }
        }
        catch(err : any){
            setError(err);
        }
        finally{
            setLoading(false);
        }
    }

    return {
        navReport,
        loading,
        error,
        fetchNavReport
    }
}