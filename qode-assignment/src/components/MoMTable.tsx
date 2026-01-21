import type { MoMReturns } from "../types/nav-report-type"

const MoMTable : React.FC<{ data : MoMReturns[] | undefined }>= ({ data }) => {
    
  return (
    <>
        <table>
            <thead>
                <tr>
                    {
                        data?.map( heading => (
                            <td>{heading.month}</td>
                        ))
                    }     
                </tr>
            </thead>
            <tbody>
                <tr>
                    {
                        data?.map( heading => (
                            <td>{Number(heading.returns).toFixed(2)}%</td>
                        ))
                    }
                </tr>
            </tbody>
        </table>
    </>
  )
}

export default MoMTable