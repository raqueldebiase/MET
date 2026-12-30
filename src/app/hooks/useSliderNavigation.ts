'use client';

import { RefObject, useEffect } from "react";
import Slider from "react-slick";

export const useSliderNavigation = (
  containerRef: RefObject<HTMLDivElement>,
  sliderRef: RefObject<Slider>,
  loading: boolean
) => {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let hasMoved = false;
    let startX = 0;
    let timer: ReturnType<typeof setTimeout>;

    const handleWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();

      if (!hasMoved && Math.abs(event.deltaX) > 5) {
        hasMoved = true;
        if (event.deltaX > 0) {
          sliderRef.current?.slickNext();
        } else {
          sliderRef.current?.slickPrev();
        }
      }

      clearTimeout(timer);
      timer = setTimeout(() => {
        hasMoved = false;
      }, 150);
    };

    const handleMouseDown = (event: MouseEvent) => {
      startX = event.clientX;
    };

    const handleClick = (event: MouseEvent) => {
      if (event.detail > 0 && Math.abs(event.clientX - startX) > 10) event.stopPropagation();
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    container.addEventListener('mousedown', handleMouseDown, true);
    container.addEventListener('click', handleClick, true);

    return () => {
      clearTimeout(timer);
      container.removeEventListener('wheel', handleWheel);
      container.removeEventListener('mousedown', handleMouseDown, true);
      container.removeEventListener('click', handleClick, true);
    };
  }, [containerRef, sliderRef, loading]);
};
