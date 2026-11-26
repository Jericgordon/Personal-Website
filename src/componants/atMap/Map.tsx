import React from "react";

import map from "./APPA_Map-1.webp";
import mappify from "./mappify.js";
import { TrekMapper } from "./mapper.ts";
import MapImageDot from "./MapImageDot.tsx";
import { useState, useMemo} from "react";
import "../../css/Map.css"
import type { MapDot,Place,LegacyPlace,TrekMap } from "./types.ts";
import { Projection } from "./types.ts";


export default function Map(
  {data} : 
  {data: Array<LegacyPlace>}) {

  const [openPicUrl,setOpenPicUrl] = useState<string>('')

  const mapDots = useMemo(() => {
    const mapper = new TrekMapper(
      {
        projection: Projection.Test,
        topLeft: 0,
        bottomRight: 0,
      },
      { hight: 10, width: 10 }
    );

    return data.map((oldPlace) => {
      const place: Place = {
        url: oldPlace.url,
        latitude: oldPlace.lot,
        longetude: oldPlace.lat,
      };

      return mapper.translate(place);
    });
  }, [data]);


  return (
    <div className="map-padding">
      <div className="map">
        <img 
          className="map-background" 
          src={map}
          width={1655}
          height={9064}
          fetchPriority="high"
          alt="Appalchaian Trail map">
        </img>
        {mapDots.map((mapDot) => (
          <MapImageDot
            key={mapDot.url}
            mapDot={mapDot}
            isOpen = {mapDot.url === openPicUrl}
            setOpenPicUrl={setOpenPicUrl}
          />
        ))}
      </div>
    </div>
  );
}
