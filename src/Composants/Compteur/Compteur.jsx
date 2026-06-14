
import { useState,useEffect,useRef } from "react";

export const OTPGenerator = () => {
  const [actif,setActif]=useState(false)
  const [sms,setSms]=useState("Click 'Generate OTP' to get a code")
  const [count,setCount]=useState(5)
  
  const handleCode=()=>{
  const modul= Math.floor(100000 +Math.random()*900000);
  setSms(modul.toString());
  setActif(true);
  setCount(5)

  }
  useEffect(()=>{
  if (!actif) return;

  if(count===0){
    setActif(false);
    return; }
  let interval = setInterval(()=>{setCount((prevCount) => prevCount - 1)
       ;
    },1000);
    
    return ()=>clearInterval(interval)

  }, [count,actif]);
  let timerMessage = "";
  if (actif && count > 0) {
    timerMessage = `Expires in: ${count} seconds`;
  } else if (!actif && count === 0 && sms !== "Click 'Generate OTP' to get a code") {
    timerMessage = "OTP expired. Click the button to generate a new OTP.";
  }
  return (
     <>
      <div className="container">
       <h1 id="otp-title">OTP Generator</h1>
       <h2 id="otp-display">{sms}</h2>
       
       <p id="otp-timer"aria-live="" aria-live="assertive"  >{timerMessage}</p>
       <button onClick={handleCode}id="generate-otp-button" disabled={actif && count > 0} className="bg-blue-600 text-white px-7 py-2 rounded disabled:opacity-50 disabled:cursor-not-allowed">
       
       Generate OTP</button>
       <div className="params flex grid grid-cols-3 ">
          <div className="para max-h-[200px]  overflow-y-auto">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore corrupti quod nulla, molestiae eum corporis assumenda quas aliquam numquam rem sunt tenetur fuga natus quo reprehenderit. Voluptatem itaque fugit mollitia?Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia, mollitia. Autem iste earum reiciendis laborum rem iure tempora, eveniet at amet, quia delectus ipsa aliquid sapiente expedita nemo assumenda suscipit. Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam aliquid illo veniam. Nihil, possimus nesciunt ab doloribus accusantium rem, quisquam nostrum provident inventore dignissimos enim, voluptate eum maiores sunt veritatis. </p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore corrupti quod nulla, molestiae eum corporis assumenda quas aliquam numquam rem sunt tenetur fuga natus quo reprehenderit. Voluptatem itaque fugit mollitia?Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia, mollitia. Autem iste earum reiciendis laborum rem iure tempora, eveniet at amet, quia delectus ipsa aliquid sapiente expedita nemo assumenda suscipit. Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam aliquid illo veniam. Nihil, possimus nesciunt ab doloribus accusantium rem, quisquam nostrum provident inventore dignissimos enim, voluptate eum maiores sunt veritatis. Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam eos itaque vel sint hic, optio illum voluptatem error eaque quibusdam voluptatum quia quidem vero nemo modi tempora voluptas fuga iure!*</p>
          </div>
          <div className="col-span-2">
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Vel quae eos porro, culpa dolores nam illum repellendus repudiandae dolorem dolor nemo magni? Accusantium illum totam eos vitae, veritatis corporis deserunt. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta aspernatur magnam, recusandae sint iure eos quo minima libero modi nostrum, dolores earum repellendus. Error totam amet quasi eveniet.</p>
          </div>
            
       </div>
      </div>
    </>
  )

};