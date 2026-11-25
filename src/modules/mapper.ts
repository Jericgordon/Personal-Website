enum Projection {
  Mercator
}

interface TrekMap {
  projection: Projection,
  //The geographic coordinates of the map
  topLeft: number; //top left
  topRight?: number; //top right
  bottomRight: number; //bottom right
  bottomLeft?: number; //bottom left
}

interface Dimensions {
  width: number;
  hight: number;
}

interface Coordinate {
  lat: number;
  lon: number;
}

interface Point {
  x: number;
  y: number;
}

abstract class Mapper {
  _trek: TrekMap;
  _dimensions: Dimensions;
  constructor(trek: TrekMap,dimensions: Dimensions){
    this._trek = trek;
    this._dimensions = dimensions;
  }
  abstract translate(coordinate:Coordinate): Point;
}



class TrekMapper extends Mapper {
  translate(coordinate:Coordinate): Point{
    let point: Point = {
      x:0,
      y:0
    }
    switch (this._trek.projection){
      case Projection.Mercator:
        
    }
    return point;
  }

}



