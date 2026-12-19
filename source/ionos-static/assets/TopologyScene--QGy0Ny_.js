import{r as g,j as y}from"./index-CgcOmrd6.js";import{R as re,I as ae,a as V,b as H,c as B,W as ce,B as W,S as Z,V as _,d as le,U as q,e as k,f as ee,g as de,h as z,L as fe,i as ue,M as te,j as pe,k as he,_ as $,C as me,u as ve,F as ge}from"./Float-BMwcicyk.js";const ne=parseInt(re.replace(/\D+/g,"")),ie=ne>=125?"uv1":"uv2",J=new W,O=new _;class N extends ae{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new V(t,3)),this.setAttribute("uv",new V(e,2))}applyMatrix4(t){const e=this.attributes.instanceStart,i=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),i.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=new H(e,6,1);return this.setAttribute("instanceStart",new B(i,3,0)),this.setAttribute("instanceEnd",new B(i,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t,e=3){let i;t instanceof Float32Array?i=t:Array.isArray(t)&&(i=new Float32Array(t));const n=new H(i,e*2,1);return this.setAttribute("instanceColorStart",new B(n,e,0)),this.setAttribute("instanceColorEnd",new B(n,e,e)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new ce(t.geometry)),this}fromLineSegments(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new W);const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),J.setFromBufferAttribute(e),this.boundingBox.union(J))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Z),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let n=0;for(let o=0,c=t.count;o<c;o++)O.fromBufferAttribute(t,o),n=Math.max(n,i.distanceToSquared(O)),O.fromBufferAttribute(e,o),n=Math.max(n,i.distanceToSquared(O));this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}}class oe extends N{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){const e=t.length-3,i=new Float32Array(2*e);for(let n=0;n<e;n+=3)i[2*n]=t[n],i[2*n+1]=t[n+1],i[2*n+2]=t[n+2],i[2*n+3]=t[n+3],i[2*n+4]=t[n+4],i[2*n+5]=t[n+5];return super.setPositions(i),this}setColors(t,e=3){const i=t.length-e,n=new Float32Array(2*i);if(e===3)for(let o=0;o<i;o+=e)n[2*o]=t[o],n[2*o+1]=t[o+1],n[2*o+2]=t[o+2],n[2*o+3]=t[o+3],n[2*o+4]=t[o+4],n[2*o+5]=t[o+5];else for(let o=0;o<i;o+=e)n[2*o]=t[o],n[2*o+1]=t[o+1],n[2*o+2]=t[o+2],n[2*o+3]=t[o+3],n[2*o+4]=t[o+4],n[2*o+5]=t[o+5],n[2*o+6]=t[o+6],n[2*o+7]=t[o+7];return super.setColors(n,e),this}fromLine(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}}class G extends le{constructor(t){super({type:"LineMaterial",uniforms:q.clone(q.merge([k.common,k.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ee(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${ne>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(e){!!e!="USE_DASH"in this.defines&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(e){!!e!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),e===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(t)}}const P=new z,X=new _,K=new _,l=new z,d=new z,x=new z,I=new _,R=new ue,f=new fe,Q=new _,C=new W,T=new Z,w=new z;let b,A;function Y(a,t,e){return w.set(0,0,-t,1).applyMatrix4(a.projectionMatrix),w.multiplyScalar(1/w.w),w.x=A/e.width,w.y=A/e.height,w.applyMatrix4(a.projectionMatrixInverse),w.multiplyScalar(1/w.w),Math.abs(Math.max(w.x,w.y))}function ye(a,t){const e=a.matrixWorld,i=a.geometry,n=i.attributes.instanceStart,o=i.attributes.instanceEnd,c=Math.min(i.instanceCount,n.count);for(let s=0,p=c;s<p;s++){f.start.fromBufferAttribute(n,s),f.end.fromBufferAttribute(o,s),f.applyMatrix4(e);const v=new _,m=new _;b.distanceSqToSegment(f.start,f.end,m,v),m.distanceTo(v)<A*.5&&t.push({point:m,pointOnLine:v,distance:b.origin.distanceTo(m),object:a,face:null,faceIndex:s,uv:null,[ie]:null})}}function Se(a,t,e){const i=t.projectionMatrix,o=a.material.resolution,c=a.matrixWorld,s=a.geometry,p=s.attributes.instanceStart,v=s.attributes.instanceEnd,m=Math.min(s.instanceCount,p.count),u=-t.near;b.at(1,x),x.w=1,x.applyMatrix4(t.matrixWorldInverse),x.applyMatrix4(i),x.multiplyScalar(1/x.w),x.x*=o.x/2,x.y*=o.y/2,x.z=0,I.copy(x),R.multiplyMatrices(t.matrixWorldInverse,c);for(let S=0,D=m;S<D;S++){if(l.fromBufferAttribute(p,S),d.fromBufferAttribute(v,S),l.w=1,d.w=1,l.applyMatrix4(R),d.applyMatrix4(R),l.z>u&&d.z>u)continue;if(l.z>u){const r=l.z-d.z,h=(l.z-u)/r;l.lerp(d,h)}else if(d.z>u){const r=d.z-l.z,h=(d.z-u)/r;d.lerp(l,h)}l.applyMatrix4(i),d.applyMatrix4(i),l.multiplyScalar(1/l.w),d.multiplyScalar(1/d.w),l.x*=o.x/2,l.y*=o.y/2,d.x*=o.x/2,d.y*=o.y/2,f.start.copy(l),f.start.z=0,f.end.copy(d),f.end.z=0;const U=f.closestPointToPointParameter(I,!0);f.at(U,Q);const M=te.lerp(l.z,d.z,U),L=M>=-1&&M<=1,j=I.distanceTo(Q)<A*.5;if(L&&j){f.start.fromBufferAttribute(p,S),f.end.fromBufferAttribute(v,S),f.start.applyMatrix4(c),f.end.applyMatrix4(c);const r=new _,h=new _;b.distanceSqToSegment(f.start,f.end,h,r),e.push({point:h,pointOnLine:r,distance:b.origin.distanceTo(h),object:a,face:null,faceIndex:S,uv:null,[ie]:null})}}}class se extends de{constructor(t=new N,e=new G({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,e=t.attributes.instanceStart,i=t.attributes.instanceEnd,n=new Float32Array(2*e.count);for(let c=0,s=0,p=e.count;c<p;c++,s+=2)X.fromBufferAttribute(e,c),K.fromBufferAttribute(i,c),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+X.distanceTo(K);const o=new H(n,2,1);return t.setAttribute("instanceDistanceStart",new B(o,1,0)),t.setAttribute("instanceDistanceEnd",new B(o,1,1)),this}raycast(t,e){const i=this.material.worldUnits,n=t.camera;n===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const o=t.params.Line2!==void 0&&t.params.Line2.threshold||0;b=t.ray;const c=this.matrixWorld,s=this.geometry,p=this.material;A=p.linewidth+o,s.boundingSphere===null&&s.computeBoundingSphere(),T.copy(s.boundingSphere).applyMatrix4(c);let v;if(i)v=A*.5;else{const u=Math.max(n.near,T.distanceToPoint(b.origin));v=Y(n,u,p.resolution)}if(T.radius+=v,b.intersectsSphere(T)===!1)return;s.boundingBox===null&&s.computeBoundingBox(),C.copy(s.boundingBox).applyMatrix4(c);let m;if(i)m=A*.5;else{const u=Math.max(n.near,C.distanceToPoint(b.origin));m=Y(n,u,p.resolution)}C.expandByScalar(m),b.intersectsBox(C)!==!1&&(i?ye(this,e):Se(this,n,e))}onBeforeRender(t){const e=this.material.uniforms;e&&e.resolution&&(t.getViewport(P),this.material.uniforms.resolution.value.set(P.z,P.w))}}class xe extends se{constructor(t=new oe,e=new G({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}}const we=g.forwardRef(function({points:t,color:e=16777215,vertexColors:i,linewidth:n,lineWidth:o,segments:c,dashed:s,...p},v){var m,u;const S=pe(L=>L.size),D=g.useMemo(()=>c?new se:new xe,[c]),[E]=g.useState(()=>new G),U=(i==null||(m=i[0])==null?void 0:m.length)===4?4:3,M=g.useMemo(()=>{const L=c?new N:new oe,j=t.map(r=>{const h=Array.isArray(r);return r instanceof _||r instanceof z?[r.x,r.y,r.z]:r instanceof ee?[r.x,r.y,0]:h&&r.length===3?[r[0],r[1],r[2]]:h&&r.length===2?[r[0],r[1],0]:r});if(L.setPositions(j.flat()),i){e=16777215;const r=i.map(h=>h instanceof he?h.toArray():h);L.setColors(r.flat(),U)}return L},[t,c,i,U]);return g.useLayoutEffect(()=>{D.computeLineDistances()},[t,D]),g.useLayoutEffect(()=>{s?E.defines.USE_DASH="":delete E.defines.USE_DASH,E.needsUpdate=!0},[s,E]),g.useEffect(()=>()=>{M.dispose(),E.dispose()},[M]),g.createElement("primitive",$({object:D,ref:v},p),g.createElement("primitive",{object:M,attach:"geometry"}),g.createElement("primitive",$({object:E,attach:"material",color:e,vertexColors:!!i,resolution:[S.width,S.height],linewidth:(u=n??o)!==null&&u!==void 0?u:1,dashed:s,transparent:U===4},p)))}),be=[0,0,0],F=[{pos:[-3.4,1.5,0],color:"#2DE1FF"},{pos:[0,0,0],color:"#FDE100",hub:!0},{pos:[3.4,1.4,-.4],color:"#2DE1FF"},{pos:[3.2,-1.5,.3],color:"#2DE1FF"},{pos:[-3.3,-1.4,-.3],color:"#FF2E4D"},{pos:[.4,-2.1,-.8],color:"#2DE1FF"}];function _e(){const a=g.useRef(null);ve((e,i)=>{a.current&&(a.current.rotation.y+=i*.07,a.current.rotation.x=te.damp(a.current.rotation.x,e.pointer.y*-.14,2,i))});const t=g.useMemo(()=>F.filter(e=>!e.hub).map(e=>[be,e.pos]),[]);return y.jsxs("group",{"data-loc":"client/src/scene/TopologyScene.tsx:26",ref:a,children:[F.map((e,i)=>y.jsx(ge,{"data-loc":"client/src/scene/TopologyScene.tsx:28",speed:1.6,rotationIntensity:.25,floatIntensity:.5,children:y.jsxs("mesh",{"data-loc":"client/src/scene/TopologyScene.tsx:29",position:e.pos,children:[y.jsx("sphereGeometry",{"data-loc":"client/src/scene/TopologyScene.tsx:30",args:[e.hub?.34:.2,24,24]}),y.jsx("meshStandardMaterial",{"data-loc":"client/src/scene/TopologyScene.tsx:31",color:e.color,emissive:e.color,emissiveIntensity:e.hub?.9:.45,roughness:.35})]})},i)),t.map((e,i)=>y.jsx(we,{"data-loc":"client/src/scene/TopologyScene.tsx:36",points:e,color:F[i+1]?.color??"#2DE1FF",lineWidth:1.2,transparent:!0,opacity:.55,dashed:!0,dashSize:.16,gapSize:.1},i))]})}function Ae(){return y.jsxs(me,{"data-loc":"client/src/scene/TopologyScene.tsx:44",dpr:[1,1.75],camera:{position:[0,.4,8.2],fov:48},gl:{alpha:!0,antialias:!0},children:[y.jsx("ambientLight",{"data-loc":"client/src/scene/TopologyScene.tsx:45",intensity:.7}),y.jsx("pointLight",{"data-loc":"client/src/scene/TopologyScene.tsx:46",position:[4,4,6],intensity:26,color:"#2DE1FF"}),y.jsx("pointLight",{"data-loc":"client/src/scene/TopologyScene.tsx:47",position:[-5,-3,4],intensity:16,color:"#FF2E4D"}),y.jsx(_e,{"data-loc":"client/src/scene/TopologyScene.tsx:48"})]})}export{Ae as default};
