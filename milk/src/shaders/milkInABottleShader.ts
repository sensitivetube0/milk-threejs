import { shaderMaterial } from '@react-three/drei';
import { extend } from '@react-three/fiber';
import * as THREE from 'three';

// 1. Define the material and its uniform values
const MilkInABottleShaderMaterial = shaderMaterial(
  {
    uTime: 0,
    uColor: new THREE.Color('#FDFEF4'),
    uCreamColor: new THREE.Color('#FFFFFF'),
  },
  // 2. Vertex Shader (glsl)
  /* glsl */ `

    uniform float uTime;
   varying float vPositionY;
  varying float vFillLevel;
    void main() {

      float fillLevel = 0.3 + uTime * 0.15 - 0.17; // Adjust the fill level as needed



    vec4 modelPosition = modelMatrix *vec4(position, 1.0);
    
 


    vec4 viewPosition = viewMatrix * modelPosition;
    
    vec4 projectionPosition = projectionMatrix * viewPosition;

    gl_Position = projectionPosition;

        // varyings

        vPositionY = position.y;
        vFillLevel = fillLevel;
    }
  `,
  // 3. Fragment Shader (glsl)
  /* glsl */ `
    uniform vec3 uColor;
    uniform float uTime;
    varying float vFillLevel;
    varying float vPositionY;
    uniform vec3 uCreamColor;
    void main() {
    
      
  if (vPositionY > vFillLevel) {
    discard;
  }
    vec3 color = mix(uColor, uCreamColor, smoothstep(vFillLevel - 0.3, vFillLevel + 0.3, vPositionY));
    


    gl_FragColor = vec4(color, 1.0);    



    }
  `
);

// 4. Extend R3F so we can use <milkShaderMaterial /> as a JSX tag
extend({ MilkInABottleShaderMaterial });

export { MilkInABottleShaderMaterial };
export type MilkInABottleShaderMaterialProps = {
  uTime?: number
  uColor?: THREE.Color | string
  uCreamColor?: THREE.Color | string
}
import { type ThreeElement } from '@react-three/fiber'


// This tells TypeScript exactly what <milkInABottleShaderMaterial> is!
declare module '@react-three/fiber' {
  interface ThreeElements {
    milkInABottleShaderMaterial: ThreeElement<typeof THREE.ShaderMaterial> & MilkInABottleShaderMaterialProps
  }
}

