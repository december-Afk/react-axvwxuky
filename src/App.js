import { useState } from "react";
  function winRound(team){
    setScore(s=>({...s,[team]:s[team]+1,round:s.round+1}));
  }

  // COMBAT
  function fight(){
    if(placedTrap){
      setScore(s=>({...s,deaths:s.deaths+1}));
      setKillcam("You triggered a trap in Objective");
      winRound("defenders");
      setScreen("killcam");
      return;
    }
    let p=roll(); let e=roll();
    if(p>=e){
      setScore(s=>({...s,kills:s.kills+1}));
      setLog(l=>[...l,`Enemy down ${p} vs ${e}`]);
      winRound("attackers");
    }
    else{
      setScore(s=>({...s,deaths:s.deaths+1}));
      setKillcam(`Killed ${e} vs ${p}`);
      winRound("defenders");
      setScreen("killcam");
    }
  }

  function move(r){
    setRoom(r);
    if(r===enemyRoom) fight();
    else setLog(l=>[...l,`Moved to ${r}`]);
  }

  // KILLCAM
  if(screen==="killcam")return(
    <div className="p-6 text-center grid gap-6">
      <h1 className="text-4xl font-bold">KILLCAM</h1>
      <Card><CardContent className="p-6">{killcam}</CardContent></Card>
      <Button onClick={()=>setScreen("game")}>Next Round</Button>
    </div>
  );

  // GAME
  return(
    <div className="p-6 grid gap-6">
      <h1 className="text-3xl font-bold">FIRST PERSON — OREGON</h1>

      {/* SCOREBOARD */}
      <Card>
        <CardContent className="p-4 grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
          <div><p className="text-sm">Round</p><p className="text-xl font-bold">{score.round}</p></div>
          <div><p className="text-sm">Attackers</p><p className="text-xl font-bold">{score.attackers}</p></div>
          <div><p className="text-sm">Defenders</p><p className="text-xl font-bold">{score.defenders}</p></div>
          <div><p className="text-sm">Kills</p><p className="text-xl font-bold">{score.kills}</p></div>
          <div><p className="text-sm">Deaths</p><p className="text-xl font-bold">{score.deaths}</p></div>
        </CardContent>
      </Card>

      <Card><CardContent className="p-4">
        <p>Weapons: R4-C • F2 • SMG-12 (1.5x)</p>
        <p>Gadgets: Breach • Drone • Flash</p>
      </CardContent></Card>

      <Card><CardContent className="p-6 text-center">
        <h2 className="text-2xl">{room}</h2>
        <p>First Person View</p>
      </CardContent></Card>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {rooms.map(r=>(
          <motion.div whileHover={{scale:1.05}} key={r}>
            <Button className="w-full" onClick={()=>move(r)}>{r}</Button>
          </motion.div>
        ))}
      </div>

      <Card><CardContent className="p-4">
        <h3>Round Log</h3>
        {log.map((l,i)=>(<p key={i}>{l}</p>))}
      </CardContent></Card>
    </div>
  );
}

