// shaders

export var VERTEX_SHADER = 'attribute vec3 position;'+
 'attribute vec3 color;'+//the color of the point
 'uniform mat4 Pmatrix;'+
 'uniform mat4 Vmatrix;'+
 'uniform mat4 Mmatrix;'+
 'varying vec3 vColor;'+

 'void main(void) { '+//pre-built function
 'gl_Position = Pmatrix*Vmatrix*Mmatrix*vec4(position, 1.);'+
 'vColor = color;'+
 '}';

export var FRAGMENT_SHADER = 'precision mediump float;'+
 'varying vec3 vColor;'+
 'void main(void) {'+
 'gl_FragColor = vec4(vColor, 1.);'+
 '}';

function makeShader(gl, type, src) {
  var sh = gl.createShader(type);
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (gl.getShaderParameter(sh, gl.COMPILE_STATUS) == false && gl.isContextLost() == false) {
    var err = gl.getShaderInfoLog(sh)
    gl.deleteShader(sh)
    throw "Shader didn't compile: " + err
  }
  return sh
}

export function createProgram(gl, vs, fs) {
  var a = makeShader(gl, gl.VERTEX_SHADER, vs)
  var b = makeShader(gl, gl.FRAGMENT_SHADER, fs)
  var shaderProgram = gl.createProgram();
  gl.attachShader(shaderProgram, a);
  gl.attachShader(shaderProgram, b);
  gl.linkProgram(shaderProgram);
  if (!gl.getProgramParameter(shaderProgram, gl.LINK_STATUS) && !gl.isContextLost()) {
    var log = gl.getProgramInfoLog(shaderProgram)
    gl.deleteProgram(shaderProgram); gl.deleteShader(a); gl.deleteShader(b)
    throw "Shader program didn't link: " + log
  }
  return { program: shaderProgram, shaders: [a, b] }
}
