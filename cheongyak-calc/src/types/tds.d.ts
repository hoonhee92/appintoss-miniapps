import React from "react";

// React 19 + framer-motion type compatibility shim
// ButtonProps extends ComponentPropsWithoutRef<typeof motion.button> which
// doesn't resolve correctly with TypeScript 5.9 + React 19, so we augment
// the exported interfaces to include the necessary props.
declare module "@toss/tds-mobile" {
  interface CTAButtonProps {
    children?: React.ReactNode;
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
    onTouchEnd?: React.TouchEventHandler<HTMLButtonElement>;
  }

  interface BottomCTATypeAProps {
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
  }
}
