import "../css/MapImageDot.css"
import React, { useEffect, useState } from "react";
/*This is a dot that positions itself on the map It takes an X and Y position to place
itself. It's also passed an Onclick to handle opening and closing the picture that's
attatched to it
*/
export default function MapImageDot({ X, Y, onClick, url, openID,percent } :
  {X:number, Y:number, onClick: () => void ,url:string,openID:string,percent: number}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(url === openID);
  },[openID])

  // function setPercent(percent:number,x:number,y:number){
  //   if ((percent <= 73.56440287070333) && (percent >= 26.235172895564595)){
  //     return {
  //       top: y,
  //       left: x -300
  //     };
  //   }
  //   if (percent <= 4.421959533550187) {
  //     return {
  //       top: y - 200,
  //       left: x + 50
  //     };
  //   }
  //   return {
  //       top: y,
  //       left: x
  //   };
  // }
  const pictureStyle = {
    left: `60%`,
    top: `${100 - percent}%`
  }


  return (
    <>
      <div className="map-dot" style={{
        left: `50%`,
        top: `${100 - percent}%`
      }} onClick={onClick} />

      <div
        className="image-container"
      >
      <img  style={(visible) ? 
        {visibility:"visible",...pictureStyle} : 
        {visibility:"hidden",...pictureStyle}} 
        src={url} className="photos"></img>     
      </div>
      
    </>
  );
}
