import { useAnimations } from "@react-three/drei";
import { useEffect } from "react";
import * as THREE from "three";

/**
 * Plays the model's own embedded animation clips (idle / standing, etc.).
 * No-op when the asset has no clips.
 */
export function useModelAnimation(
  animations: THREE.AnimationClip[],
  groupRef: React.RefObject<THREE.Group | null>
) {
  const { actions, names } = useAnimations(animations, groupRef);

  useEffect(() => {
    if (names.length === 0) return;

    const actionName = names[0];
    const action = actions[actionName];

    if (action) {
      action.reset().fadeIn(0.5).play();
    }

    return () => {
      actions[actionName]?.fadeOut(0.5);
    };
  }, [actions, names]);

  return { actions, names };
}
