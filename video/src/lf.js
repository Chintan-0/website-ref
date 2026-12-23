import { createContext, useContext } from 'react';
import { useCurrentFrame as raw } from 'remotion';

// Scene-local frame: scenes start their fade-in OV frames early, so children subtract that offset
// and every event in timeline.js is expressed in frames from the scene's nominal start.
export const Off = createContext(0);
export const useLF = () => raw() - useContext(Off);
