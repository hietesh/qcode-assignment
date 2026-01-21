import { Area, AreaChart, CartesianGrid, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { ReportItem } from '../types/nav-report-type'

const EquityChart : React.FC<{ data : ReportItem[] | undefined }> = ( 
    { 
        data 
    }
) => {
   
  return (
    <>
        <div style={{ width: '100%', maxWidth: 900 }}>
            <div style={{ height: 300  }}>
                <ResponsiveContainer> 
                    <LineChart data={data} syncId="portfolio">
                        <CartesianGrid strokeDasharray="5 5"></CartesianGrid>
                        <XAxis dataKey="date" hide/>

                        <YAxis
                            tickFormatter={(v) => `${v}`}
                        />

                        <Tooltip
                            formatter={(value) => [`${value}`, 'Equity']}
                        />

                        <Line
                            type="monotone"
                            dataKey="nav"
                            stroke="#2ecc71"
                            strokeWidth={2}
                            dot={false}
                        />

                    </LineChart>

                </ResponsiveContainer>
            </div>

            <div style={{height : 140 , marginTop: -10}}>
                <ResponsiveContainer>
                     <AreaChart data={data}>
                        <CartesianGrid strokeDasharray="3 3"></CartesianGrid>
                        <XAxis dataKey="date" hide/>

                        <YAxis
                            domain={[dataMin => Math.floor(dataMin), 0]}
                            tickFormatter={(v) => `${Math.abs(v)}`}
                        />

                        <Tooltip
                            formatter={(value) => [`${Math.abs(Number(value))}`, 'Drawdown']}
                        />

                        <ReferenceLine
                            y={0}
                            stroke="#999"
                            strokeDasharray="3 3"
                        />
                        <Area
                            type="monotone"
                            dataKey="drawdown"
                            stroke="#e74c3c"
                            fill="#e74c3c"
                            fillOpacity={0.35}
                            baseValue={0}
                        />
                    </AreaChart>
                </ResponsiveContainer>

            </div>
        </div>
    </>
    
  )
}

export default EquityChart;