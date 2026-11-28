// Magnetic Button, obtido via 21st.dev
// Original: Hirael <https://hirael.com/components/animation/magnetic-button>
// MIT · Mohammad Shehadeh · https://github.com/MohammadShehadeh/hirael
// Ajustes: força padrão menor e efeito desativado em telas de toque.

"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { type HTMLMotionProps, motion, useReducedMotion, useSpring } from "motion/react";

import { cn } from "@/lib/utils";

const MotionSlot = motion.create(Slot);

const SPRING = { stiffness: 200, damping: 15, mass: 0.1 };

interface MagneticButtonProps extends HTMLMotionProps<"button"> {
  /** Força da atração, como fração da distância do cursor ao centro. */
  strength?: number;
  /** Renderiza o elemento filho no lugar de um <button> (ex.: um link). */
  asChild?: boolean;
}

const MagneticButton = ({
  className,
  strength = 0.22,
  asChild = false,
  ...props
}: MagneticButtonProps) => {
  const reduced = useReducedMotion();
  const x = useSpring(0, SPRING);
  const y = useSpring(0, SPRING);

  const onPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reduced || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const Comp = asChild ? MotionSlot : motion.button;

  return (
    <Comp
      data-slot="magnetic-button"
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      style={{ x, y }}
      className={cn(className)}
      {...props}
    />
  );
};

export { MagneticButton };

export default MagneticButton;
