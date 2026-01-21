export type ReportItem = {
    date : string;
    nav : number;
    drawdown : number;
}

export interface NavReportItem {
    title : string,
    startDate : string,
    endDate : string,
    navData : ReportItem[]
}

export interface MoMReturns {
    month : string,
    nav : number,
    returns : number | null
}