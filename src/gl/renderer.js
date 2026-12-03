import { COLORS, INDICES } from '../cube/geometry.js'
import { CAMERA_DISTANCE } from '../config.js'
import { get_projection, identity } from './mat4.js'
import { createProgram, VERTEX_SHADER, FRAGMENT_SHADER } from './shaders.js'

// sets up the webgl stuff, gives back draw()
export function createCubeRenderer(gl) {
  var thing = createProgram(gl, VERTEX_SHADER, FRAGMENT_SHADER)
  var shaderProgram = thing.program

  var position = gl.getAttribLocation(shaderProgram, "position");
  var color = gl.getAttribLocation(shaderProgram, "color");
  var Pmatrix = gl.getUniformLocation(shaderProgram, "Pmatrix");
  var Vmatrix = gl.getUniformLocation(shaderProgram, "Vmatrix");
  var Mmatrix = gl.getUniformLocation(shaderProgram, "Mmatrix");

  var vertex_buffer = gl.createBuffer ();
  gl.bindBuffer(gl.ARRAY_BUFFER, vertex_buffer);
  gl.bufferData(gl.ARRAY_BUFFER, 24 * 4, gl.DYNAMIC_DRAW); // 24 floats * 4 bytes
  var color_buffer = gl.createBuffer ();
  gl.bindBuffer(gl.ARRAY_BUFFER, color_buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(COLORS), gl.STATIC_DRAW);
  var index_buffer = gl.createBuffer ();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, index_buffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(INDICES), gl.STATIC_DRAW);

  var view_matrix = identity()
  view_matrix[14] = view_matrix[14]-CAMERA_DISTANCE;//zoom

  var r = {}

  r.draw = function (vertices, mov_matrix, fov) {
    var W = gl.drawingBufferWidth, H = gl.drawingBufferHeight

    gl.viewport(0.0, 0.0, W, H);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.clearColor(0, 0, 0, 0);
    gl.clearDepth(1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    gl.useProgram(shaderProgram);

    // vertices update
    gl.bindBuffer(gl.ARRAY_BUFFER, vertex_buffer);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, vertices);
    gl.vertexAttribPointer(position, 3, gl.FLOAT, false,0,0) ;
    gl.enableVertexAttribArray(position);

    gl.bindBuffer(gl.ARRAY_BUFFER, color_buffer);
    gl.vertexAttribPointer(color, 3, gl.FLOAT, false,0,0) ;
    gl.enableVertexAttribArray(color);

    gl.uniformMatrix4fv(Pmatrix, false, get_projection(fov, W / H, 1, 100));
    gl.uniformMatrix4fv(Vmatrix, false, view_matrix);
    gl.uniformMatrix4fv(Mmatrix, false, mov_matrix);

    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, index_buffer);
    //gl.enable(gl.BLEND);
    gl.drawElements(gl.TRIANGLES, INDICES.length, gl.UNSIGNED_SHORT, 0);
  }

  // cleanup
  r.dispose = function () {
    gl.deleteBuffer(vertex_buffer)
    gl.deleteBuffer(color_buffer)
    gl.deleteBuffer(index_buffer)
    gl.deleteProgram(shaderProgram)
    for (var i = 0; i < thing.shaders.length; i++) gl.deleteShader(thing.shaders[i])
  }

  return r
}
