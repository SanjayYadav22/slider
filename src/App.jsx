import { useState } from "react";
import { dateArray, strategyArray } from "./data/data";

export default function App() {

  const [view,setView] = useState("Bullish");
  const [date,setDate] = useState(dateArray[0]);
   const [open,setOpen] = useState(false);

  const selected = strategyArray.find(item => item.View === view);
  const strategies = selected?.Value?.[date] || [];

  const counts = {};

  strategies.forEach(s=>{
    counts[s] = (counts[s] || 0) + 1
  })

  return (

    <div className="app">

      {/* Toggle */}
      <div className="toggle">

        {["Bullish","Bearish","RangeBound","Volatile"].map(v => (

          <button
            key={v}
            className={view === v ? "active" : ""}
            onClick={()=>setView(v)}
          >
            {v}
          </button>

        ))}

      </div>

      {/* Dropdown */}

    <div className="dropdown-wrapper">

  <div className="dropdown">
    <div className="selected" onClick={()=>setOpen(!open)}>
      {date}
    </div>
  </div>

  {open && (
    <ul className="menu">
      {dateArray.map(d => (
        <li
          key={d}
          onClick={()=>{
            setDate(d)
            setOpen(false)
          }}
        >
          {d}
        </li>
      ))}
    </ul>
  )}

</div>


      {/* Strategy List */}

     <div className="strategy-list">

      {strategies.length === 0 ? (

        <div className="empty">
          There are no strategies for <p> <b>{date}</b></p>
        </div>

      ) : (

        Object.entries(counts).map(([name,count])=> (

          <div className="strategy-card" key={name}>

            <span>{name}</span>

            <span className="count">
              • {count} {count > 1 ? "Strategies" : "Strategy"}
            </span>

          </div>

        ))

      )}

</div>

    </div>

  );
}