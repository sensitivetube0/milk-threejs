import { shaderMaterial } from '@react-three/drei';
import { extend } from '@react-three/fiber';
import * as THREE from 'three';

// 1. Define the material and its uniform values
const MilkShaderMaterial = shaderMaterial(
  {
    uTime: 0,
    uColor: new THREE.Color('#000000'),
  },
  // 2. Vertex Shader (glsl)
  /* glsl */ `

    uniform float uTime;


    void main() {
    vec4 modelPosition = modelMatrix *vec4(position, 1.0);
    
    float elevation = sin(modelPosition.y  * 25. + uTime * 370.0) * 
    sin(modelPosition.z * 17.0 + uTime * 370.0) * 
    0.002; // Wavy effect    


    modelPosition.x += elevation; // Wavy effect
    
    vec4 viewPosition = viewMatrix * modelPosition;
    
    vec4 projectionPosition = projectionMatrix * viewPosition;

    gl_Position = projectionPosition;
    

    }
  `,
  // 3. Fragment Shader (glsl)
  /* glsl */ `
    uniform vec3 uColor;


    void main() {


      // Just output pure milk-white mapped to the custom color
      gl_FragColor = vec4(uColor, 1.0);
    }
  `
);

// 4. Extend R3F so we can use <milkShaderMaterial /> as a JSX tag
extend({ MilkShaderMaterial });

export { MilkShaderMaterial };
export type MilkShaderMaterialProps = {
  uTime?: number
  uColor?: THREE.Color | string

}
import { type ThreeElement } from '@react-three/fiber'


// This tells TypeScript exactly what <milkShaderMaterial> is!
declare module '@react-three/fiber' {
  interface ThreeElements {
    milkShaderMaterial: ThreeElement<typeof THREE.ShaderMaterial> & MilkShaderMaterialProps
  }
}

