import { useEffect, useMemo, useState } from "react";
import { useNavReport } from "../hooks/useNavReport";
import EquityChart from "../components/EquityChart";
import { ddmmyyyyToISO, parseAnyDateToTime } from "../utils/converter";
import type { MoMReturns } from "../types/nav-report-type";
import MoMTable from "../components/MoMTable";

const Portfolio = ()=> {

    const {
        loading,
        fetchNavReport,
        error,
        navReport
    } = useNavReport();

    useEffect( ()=> {
        fetchNavReport();
    },[]);

    const [fromDate,setFromDate] = useState<string>('');
    const [toDate,setToDate] = useState<string>('');


    const filteredDates = useMemo( ()=> {
        const items = navReport?.navData;
        if (!items || items.length === 0) return [];

        const from = fromDate ? parseAnyDateToTime(fromDate) : NaN;
        const to = toDate ? parseAnyDateToTime(toDate) : NaN;

        if (!fromDate && !toDate) return items;
        
        return items.filter( it => {
            const t = parseAnyDateToTime(String(it.date));
            if (isNaN(t)) return false;
            if (!isNaN(from) && t < from) return false;
            if (!isNaN(to) && t > to) return false;
            return true;
        })

    },[navReport, fromDate, toDate]);

    const [selectedYear,setSelectedYear] = useState<number>(2015);

    const trailingReturns = useMemo( ()=> {
        const items = navReport?.navData;
        if (!items || items.length === 0) return [];
        
        const yearData = navReport.navData.filter(item => {
            const d = new Date(ddmmyyyyToISO(item.date));
            return d.getFullYear() === selectedYear;
        });

        if (yearData.length === 0) return [];

        const monthMap = new Map<string, number>();

        yearData.forEach(item => {
            const d = new Date(ddmmyyyyToISO(item.date));
            const monthKey = `${d.getFullYear()}-${d.getMonth()}`;
            monthMap.set(monthKey, item.nav);
        });

        const result: MoMReturns[] = [];
        let prevNav: number | null = null;

        Array.from(monthMap.entries()).forEach(([key, nav]) => {
            const [, monthIndex] = key.split("-");
            const monthName = new Date(
                selectedYear,
                Number(monthIndex)
            ).toLocaleString("default", { month: "short" });
    
            const returns =
                prevNav !== null
                    ? ((nav - prevNav) / prevNav) * 100
                    : null;
    
            result.push({
                month: monthName,
                nav,
                returns,
            });
    
            prevNav = nav;
        });
    
        return result;

    },[navReport,selectedYear])


    if(loading)
        return <>
            <h2>Loading Blogs...</h2>
        </>

    if(error){
        return (
            <>
                <p>Error : {error}</p>
                <button
                    onClick={fetchNavReport}
                >Retry</button>
            </>
        )
    }

    return (
        <>
            <h1>PortFolio</h1>

            <div className="mom-table">
                <div className="mom-header">
                    <h3>Trailing Returns</h3>

                    <select
                        onChange={ (e)=> setSelectedYear(Number(e.target.value))}
                        value={selectedYear}
                        id="trailing-year"
                    >
                        <option value={2015}>2015</option>
                        <option value={2016}>2016</option>
                        <option value={2017}>2017</option>
                        <option value={2018}>2018</option>
                        <option value={2019}>2019</option>
                        <option value={2020}>2020</option>
                        <option value={2021}>2021</option>
                        <option value={2022}>2022</option>
                        <option value={2023}>2023</option>
                        <option value={2024}>2024</option>
                    </select>
                </div>
                
                <MoMTable 
                    data={trailingReturns}
                ></MoMTable>
                
            </div>

            <div className="equity-chart">

                <div className="chart-filter-wrapper">
                    <div className="chart-header">
                        <h3>Equity Curve</h3>
                        <p>Live Since : {navReport?.startDate} <span className="" onClick={ ()=> { setFromDate(''); setToDate('') } }>Reset</span></p>
                    </div>
                    <div className="chart-filter">
                        <form>
                            <div>
                                <label htmlFor="from-date">From Date</label>
                                <input 
                                    type='date'
                                    onChange={ (e)=> setFromDate(e.target.value)}
                                    id="from-date"
                                    max={ ddmmyyyyToISO(navReport?.endDate || '')}
                                    min={ ddmmyyyyToISO(navReport?.startDate || '')}
                                    value={fromDate}
                                ></input>
                            </div>

                            <div>
                                <label htmlFor="to-date">To Date</label>
                                <input 
                                    type='date'
                                    onChange={ (e)=> setToDate(e.target.value)}
                                    id="to-date"
                                    value={toDate}
                                    max={ ddmmyyyyToISO(navReport?.endDate || '')}
                                    min={ ddmmyyyyToISO(navReport?.startDate || '')}
                                ></input>
                            </div>
                        </form>
                    </div>
                </div>

                <EquityChart
                    data={filteredDates}
                ></EquityChart>
            </div>
        </>
    )
}

export default Portfolio;