
export default function Dashboard({state,data}){

  if(state==="loading"){
    return <p>Loading...</p>
  }

  if(state==="error"){
    return <p>Error loading data</p>
  }

  if(state==="empty"){
    return <p>No data available</p>
  }

  return(
    <ul>
      {data.map((item,i)=>(
        <li key={i}>{item}</li>
      ))}
    </ul>
  )
}
