import React from "react"
import {useState} from "react"
import {useEffect} from "react"

function App()
{

  const [secondsLeft,setSecondsLeft] = useState(1500);
  const [isRunning,setIsRunning] = useState(false);
  const [mode,setMode] = useState("Focus");

  const [infiniteHydraHp,setInfiniteHydraHp] = useState(()=>
  {
    const saveFile = localStorage.getItem("hydrahp");
    return saveFile !== null? Number(saveFile):500;
  });

  const [questName,setQuestName] = useState(()=>{
    const saveFile = localStorage.getItem("questname");
    return saveFile !==null?saveFile:"Defeat Infinite Hydra";
  });
  const [streak,setStreak] = useState(()=>{
    const saveFile = localStorage.getItem("savedStreak");
    return saveFile !==null ? saveFile : 0;
  });

  const [battleHistory,setBattleHistory] = useState(()=>{
    const saveFile = localStorage.getItem("battlehistory");
    return saveFile !== null ? saveFile:[];
  })
 

  useEffect(()=>{
    if(!isRunning) return;

    const interval = setInterval(()=>{
      setSecondsLeft((prevSecondsLeft) =>
      {
        if(prevSecondsLeft<=1)
        {
          setIsRunning(false);
          return 0;
        }
        return prevSecondsLeft -1;
      });
    },1000);

    return() =>  clearInterval(interval);

  },[isRunning])


  useEffect(()=>{

    if(secondsLeft > 0) return;


    if(mode==="Focus")
    {
      console.log("we are hitting the enemy");
      const currentDamage = 100 + streak*25;
  
      setInfiniteHydraHp((prevHp)=> Math.max(0,prevHp-currentDamage));
      setBattleHistory((prevHistory)=>[...prevHistory,{id:crypto.randomUUID(),quest:questName,damage:currentDamage}])
      setStreak((prevStreak)=>prevStreak+1);
      
    }

  },[secondsLeft])


  useEffect(()=>{

    localStorage.setItem("hydrahp",String(infiniteHydraHp));

  },[infiniteHydraHp])

  useEffect(()=>{
    localStorage.setItem("questname",String(questName));
  },[questName])

  return(
    <>
    <div className="boss-area">
    <p>Infinite Loop Hydra</p>
    <p>HP :{infiniteHydraHp}</p>
    </div>

    <p>Your Active Quest : {questName}</p>
    <p>{Math.floor(secondsLeft/60).toString().padStart(2,"0")}:{(secondsLeft%60).toString().padStart(2,"0")}</p>
    <div className="button-area">
    <button onClick={()=>setIsRunning(true)}>Start</button>
    <button onClick={()=>setIsRunning(false)}>Pause</button>
    <button onClick ={()=>{mode ==="Focus"?setSecondsLeft(1500):setSecondsLeft(300);
      setIsRunning(false);setInfiniteHydraHp(500);setStreak(0);setBattleHistory([])}}>
      Reset</button>
    <button onClick={()=>{setSecondsLeft(3);setIsRunning(true)}}>Test 3s</button>
    </div>

    <div className="current-mode">
    <p>Active Mode :{mode}</p>
    <button onClick={()=>{setMode("Focus");setSecondsLeft(1500);setIsRunning(false)}}>Focus</button>
    <button onClick={()=>{setMode("Break");setSecondsLeft(300);setIsRunning(false)}}>Break</button>
    <br></br>
    </div>

    <div>
      <p>Streak: {streak}</p>
    </div>

    

      <div>
        <p>Type your quest name below : </p>
        <input value={questName} onChange={(e)=>{setQuestName(e.target.value)}}/>
      </div>

      <div>
        <p>Battle History</p>
        <ul>
          {battleHistory.map((bh)=>(

            <li key={bh.id}><p>{bh.quest},{bh.damage}</p>
            </li>
          ))}
        </ul>
      </div>

      {infiniteHydraHp===0 ? <h1>INFINITE HYDRA DEFEATED </h1>:null}
    </>
  )
}

export default App