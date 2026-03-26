import { useEffect, useRef } from "react";

export const OutsideClickWrapper = ({ children, onOutsideClick }) => {
  const ref = useRef();

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        onOutsideClick();
      }
    };

    const handleEsc = (e) => {
      if (e.key === "Escape") {
        onOutsideClick();
      }
    };

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [onOutsideClick]);

  return <div ref={ref}>{children}</div>;
};
