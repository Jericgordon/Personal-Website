import "../../css/MapImageDot.css"
import React from "react";
import { preload } from "react-dom";
import type { MapDot } from "./types.ts";
/*This is a dot that positions itself on the map It takes an X and Y position to place
itself. It's also passed an Onclick to handle opening and closing the picture that's
attatched to it
*/

export default function MapImageDot({mapDot, setOpenPicUrl, isOpen } :
  {mapDot: MapDot, setOpenPicUrl: (url:string) => void, isOpen:boolean}) {

  const pictureStyle = {
    left: `${mapDot.xPercent + 10}%`,
    top:  `${mapDot.yPercent}%`
  }

  function openCloseImage() : void{
    if (isOpen) {
      setOpenPicUrl(''); //no pic is showing
    } else {
      setOpenPicUrl(mapDot.url);
    }
  }

  return (
    <>
      <div className="map-dot" style={{
        left: `${mapDot.xPercent}%`,
        top: `${mapDot.yPercent}%`
      }} onMouseEnter={() => preload(mapDot.url, { as: "image" })} onClick={openCloseImage} />
      {isOpen && (
       
      <div className="image-container">
        <img  style={(isOpen) ? 
          {visibility:"visible",...pictureStyle} : 
          {visibility:"hidden",...pictureStyle}} 
          src={mapDot.url} className="photos"></img>     
      </div>
      )}
    </>
  );
}
