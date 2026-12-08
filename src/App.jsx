import React from "react"
import {useState} from "react"
import {useEffect} from "react"

function App()
{
  //
  const [manaSeconds,setManaSeconds] = useState(120);
  const [healthPool,setHealthPool] = useState(100);
  const [potionCount,setPotionCount] = useState(3);
  const [turnState,setTurnState] = useState("player");
  const [statusState,setStatusState] = useState("[Ready To Attack]");
  const [infiniteHydraHp,setInfiniteHydraHp] = useState(()=>
  {
    const saveFile = localStorage.getItem("hydrahp");
    return saveFile !== null? Number(saveFile):500;
  });

  const [questName,setQuestName] = useState("[ -- Defeat the Hydra -- ]");

  const [battleHistory,setBattleHistory] = useState(()=>{
    const saveFile = localStorage.getItem("battlehistorydata");
    return saveFile !== null ? JSON.parse(saveFile):[];
  })


// Game Functions --- 
  function handleAttackRoll()
  {
    if(turnState!=="player" || healthPool<=0 || infiniteHydraHp<=0 || manaSeconds<=0) return;
    if(manaSeconds<3){setStatusState("Out of Mana ! Game Over "); return; }
    //player attacks deals damage

     setStatusState("[Attacking . . .]")
     const damageDealt = Math.floor(Math.random()*16)+1;
     const newHydraHp = Math.max(0,infiniteHydraHp-damageDealt);

     setInfiniteHydraHp(newHydraHp);
     setManaSeconds((prev)=>prev-3);
     setBattleHistory((prevBattleHistory)=>[...prevBattleHistory,{id:crypto.randomUUID(),turn:"player",name:questName,damage:damageDealt}]);
     if(newHydraHp>0)
     {
      setTurnState("boss");
      
     }
     else{setStatusState("Hydra Defeated");}
    

  }

  function handleHeal()
  {
    if (turnState !== "player" || healthPool <= 0 || infiniteHydraHp <= 0 || potionCount <= 0 || manaSeconds < 10) return;
    setStatusState("[Healing . . .]")
    setManaSeconds((prev)=>prev-10);
    setPotionCount((prev)=>prev-1);
    setHealthPool((prev)=>prev+30);
    setTurnState("boss");
    setBattleHistory((prevBattleHistory)=>[...prevBattleHistory,{id:crypto.randomUUID(),turn:"player-healed restored 30hp",name:questName,damage:0}]);
    console.log("Used Potion , Healed 10 hp ");
    // Add health + 10 then Turn over boss Turn
  }

  function bossTurnAttack()
  {
    console.log("we are getting attacked");
    const bossDamageDealt = Math.floor(Math.random()*20)+1;
    const updatedHealthpool = Math.max(0,healthPool-bossDamageDealt);
    
    setHealthPool(updatedHealthpool);

    setBattleHistory((prevBattleHistory)=>[...prevBattleHistory,{id:crypto.randomUUID(),turn:"boss",name:questName,damage:bossDamageDealt}]);

    if(updatedHealthpool<=0)
    {
      setStatusState("[You are defeated ! Hydra Won ]")
    }
    else
    {
       setStatusState("[Ready to Attack]")
       setTurnState("player");
    }
   
    

    
  }


  function handleReset()
  {
    setManaSeconds(120);
    setHealthPool(100);
    setInfiniteHydraHp(500);
    setBattleHistory([]);
    setTurnState("player");
    setStatusState("[Ready To Attack]")
    setPotionCount(3);

  }
 
//UseEffects for Storing game data in local Storage

  useEffect(()=>{
    
    if(turnState!=="boss" || healthPool<=0 || infiniteHydraHp<=0) return;

    const bossPrepTimer = setTimeout(()=>{
      setStatusState("[Boss Attacking . . .]")
    },1500);

    const bossAttackTimer = setTimeout(()=>{
      bossTurnAttack();
    },1500);

    

    return ()=>
      {clearTimeout(bossPrepTimer);
       clearTimeout(bossAttackTimer);
      };

    
  },[turnState])


  useEffect(()=>{

    localStorage.setItem("hydrahp",String(infiniteHydraHp));

  },[infiniteHydraHp])

  useEffect(()=>{
    localStorage.setItem("battlehistorydata",JSON.stringify(battleHistory));

  },[infiniteHydraHp,healthPool,battleHistory])



 
  // create more hp and mana for use effect or just one to minimuse the effects use 

  return(
    <>
    <div className="boss-area">

    <h2>Infinite Loop Hydra</h2>


      <div style={{ whiteSpace: "pre", fontFamily: "monospace" }}>
  {`  8-  8-  8-
   \\  |  /
    \\ | /
   (=====)
   /     \\
  (_______)`}
</div>

    <p>HP :{infiniteHydraHp}</p>
    <h3>{statusState}</h3>
    </div>

    <p>Quest Objective : {questName}</p>
    <p>{manaSeconds}</p>
    <p>Current Turn : {turnState}</p>
    <div className="button-area">
    <button onClick ={handleAttackRoll}>Attack</button>
    <button onClick={handleHeal}>Heal</button>
  
    <button onClick ={handleReset}>Reset</button>
    <button onClick={()=>{localStorage.clear();}}>Reset Savedata</button>
    
    </div>

      <div>
        <h2>Player</h2>
        <p>Health  :{healthPool}</p>
        <p>Potions : {potionCount}</p>
      </div>

      <div>
        <p>Battle History</p>
        <ul>
          {battleHistory.map((bh)=>(

            <li key={bh.id}><p>Turn:{bh.turn}  ,  Quest: {bh.name}  ,  Damage Dealt: {bh.damage}</p>
            </li>
          ))}
        </ul>
      </div>

      {infiniteHydraHp===0 ? <h1>INFINITE HYDRA DEFEATED </h1>:null}
    </>
  )
}

export default App