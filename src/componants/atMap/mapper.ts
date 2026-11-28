import type { Coordinates, TrekMap,Place, MapDot} from "./types.ts";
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



function lambertImageCoordinates(trek: TrekMap) {
  const { projectionCenter, topLeft, topRight, bottomLeft, bottomRight } = trek;
  if (!projectionCenter || !topRight || !bottomLeft) {
    throw new TypeError("Lambert azimuthal equal-area requires a projection center and all four corners");
  }

  const radians = Math.PI / 180;
  const sinCenter = Math.sin(projectionCenter.latitude * radians);
  const cosCenter = Math.cos(projectionCenter.latitude * radians);
  const centerLongitude = projectionCenter.longitude;
  function project({ latitude, longitude }: Coordinates) {
    const angle = latitude * radians;
    const deltaLongitude = (longitude - centerLongitude) * radians;
    const sinLatitude = Math.sin(angle);
    const cosLatitude = Math.cos(angle);
    const scale = Math.sqrt(2 / (
      1 + sinCenter * sinLatitude + cosCenter * cosLatitude * Math.cos(deltaLongitude)
    ));
    return {
      x: scale * cosLatitude * Math.sin(deltaLongitude),
      y: scale * (cosCenter * sinLatitude - sinCenter * cosLatitude * Math.cos(deltaLongitude)),
    };
  }

  const origin = project(topLeft);
  const right = project(topRight);
  const bottom = project(bottomLeft);
  const opposite = project(bottomRight);
  const horizontal = { x: right.x - origin.x, y: right.y - origin.y };
  const vertical = { x: bottom.x - origin.x, y: bottom.y - origin.y };
  const skew = {
    x: opposite.x - right.x - bottom.x + origin.x,
    y: opposite.y - right.y - bottom.y + origin.y,
  };

  return (coordinates: Coordinates) => {
    const point = project(coordinates);
    let u = 0.5;
    let v = 0.5;
    // Invert the bilinear mapping from the image rectangle to the projected corners.
    for (let iteration = 0; iteration < 8; iteration++) {
      const errorX = point.x - (origin.x + u * horizontal.x + v * vertical.x + u * v * skew.x);
      const errorY = point.y - (origin.y + u * horizontal.y + v * vertical.y + u * v * skew.y);
      const ux = horizontal.x + v * skew.x;
      const uy = horizontal.y + v * skew.y;
      const vx = vertical.x + u * skew.x;
      const vy = vertical.y + u * skew.y;
      const determinant = ux * vy - uy * vx;
      u += (errorX * vy - errorY * vx) / determinant;
      v += (ux * errorY - uy * errorX) / determinant;
    }
    return { xPercent: u * 100, yPercent: v * 100 };
  };
}

export class TrekMapper extends Mapper {
  private readonly projectToImage?: ReturnType<typeof lambertImageCoordinates>;

  constructor(trek: TrekMap, dimensions: Dimensions) {
    super(trek, dimensions);
    if (trek.projection === Projection.LambertAzimuthalEqualArea) {
      this.projectToImage = lambertImageCoordinates(trek);
    }
  }

  translate(place:Place): MapDot {
    switch (this._trek.projection){
      case Projection.LambertAzimuthalEqualArea:
        return {
          url: place.url,
          ...this.projectToImage!({ latitude: place.latitude, longitude: place.longetude }),
        };
      case Projection.Test:
        let percent = this._legacy.calculatePercentage(place.latitude,place.longetude)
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



