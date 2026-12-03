// matrix stuff from the tutorial
// dont ask me how this works lol

export function identity() {
  return [1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]
}

export var translation = function (x, y, z) {
  var m = identity()
  m[12] = x; m[13] = y; m[14] = z
  return m
}

// had to change this so it works on phones
export function get_projection(angle, a, zMin, zMax) {
 var ang = 1 / Math.tan((angle * Math.PI) / 360);//angle*.5
 var x = a >= 1 ? ang / a : ang
 var y = a >= 1 ? ang : ang * a
 var nf = 1 / (zMin - zMax)
 return [
  x, 0 , 0, 0,
  0, y, 0, 0,
  0, 0, (zMax + zMin) * nf, -1,
  0, 0, 2 * zMax * zMin * nf, 0
 ];
}
export const perspective = get_projection

function rotateZ(m, angle) {
 var c = Math.cos(angle);
 var s = Math.sin(angle);
 var mv0 = m[0], mv4 = m[4], mv8 = m[8];

 m[0] = c*m[0]-s*m[1];
 m[4] = c*m[4]-s*m[5];
 m[8] = c*m[8]-s*m[9];

 m[1]=c*m[1]+s*mv0;
 m[5]=c*m[5]+s*mv4;
 m[9]=c*m[9]+s*mv8;
}

export function rotateX(m, angle) {
 var c = Math.cos(angle);
 var s = Math.sin(angle);
 var mv1 = m[1], mv5 = m[5], mv9 = m[9];

 m[1] = m[1]*c-m[2]*s;
 m[5] = m[5]*c-m[6]*s;
 m[9] = m[9]*c-m[10]*s;

 m[2] = m[2]*c+mv1*s;
 m[6] = m[6]*c+mv5*s;
 m[10]= m[10]*c+mv9*s;
}

export function rotateY(m, angle) {
 var c = Math.cos(angle);
 var s = Math.sin(angle);
 var mv0 = m[0], mv4 = m[4], mv8 = m[8];

 m[0] = c*m[0]+s*m[2];
 m[4] = c*m[4]+s*m[6];
 m[8] = c*m[8]+s*m[10];

 m[2] = c*m[2]-s*mv0;
 m[6] = c*m[6]-s*mv4;
 m[10]= c*m[10]-s*mv8;
}

//export { rotateZ } // not using z rn
