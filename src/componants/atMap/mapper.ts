import type { TrekMap,Place, MapDot} from "./types.ts";
import { Projection } from "./types.ts";

//TEMP
import mappify from "./mappify.js";

interface Dimensions {
  width: number;
  hight: number;
}

abstract class Mapper {
  _trek: TrekMap;
  _dimensions: Dimensions;
  _legacy: any
  constructor(trek: TrekMap,dimensions: Dimensions){
    this._trek = trek;
    this._dimensions = dimensions;
    this._legacy = mappify
  }
  abstract translate(place:Place): MapDot;
}



export class TrekMapper extends Mapper {
  translate(place:Place): MapDot {
    switch (this._trek.projection){
      case Projection.Test:
        let percent = this._legacy.calculatePercentage(place.longetude,place.latitude)
        console.debug(place,percent)
        return {
          url: place.url,
          xPercent: 50,
          yPercent: 100 - percent
        }
      default:
        throw new TypeError(`TrekMapper does not currently support projection type ${this._trek.projection}`)
    }
     
  }

}



