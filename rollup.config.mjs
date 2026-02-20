import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import typescript from "@rollup/plugin-typescript";
import terser from "@rollup/plugin-terser";

export default {
  input: "andi/andi.js",
  output: [
    {
      file: "dist/andi.js",
      format: "iife",
      name: "ANDI",
      sourcemap: true,
    },
    {
      file: "dist/andi.min.js",
      format: "iife",
      name: "ANDI",
      plugins: [terser()],
    },
  ],
  plugins: [
    resolve({ browser: true }),
    commonjs(),
    typescript({ tsconfig: "./tsconfig.json" }),
  ],
};
