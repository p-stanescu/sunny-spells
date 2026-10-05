export type SlidePositions = {
  firstSlidePosition: number;
  secondSlidePosition: number | null;
  thirdSlidePosition: number | null;
};

export function getActiveSlideIndex(
  slidePositions: SlidePositions,
  viewportLeft: number,
): number {
  const positions = [
    slidePositions.firstSlidePosition,
    slidePositions.secondSlidePosition,
    slidePositions.thirdSlidePosition,
  ];

  let activeSlideIndex = 0;

  let shortestLeftEdgeDifference: number | null = null;

  for (let slideIndex = 0; slideIndex < positions.length; slideIndex += 1) {
    const slidePosition = positions[slideIndex];

    if (slidePosition === null) {
      continue;
    }

    const leftEdgeDifference = Math.abs(slidePosition - viewportLeft);

    if (
      shortestLeftEdgeDifference === null ||
      leftEdgeDifference <= shortestLeftEdgeDifference
    ) {
      activeSlideIndex = slideIndex;
      shortestLeftEdgeDifference = leftEdgeDifference;
    }
  }

  return activeSlideIndex;
}

export function getClickedSlidePosition(
  slidePositions: SlidePositions,
  clickedSlideIndex: number,
): number | null {
  const positions = [
    slidePositions.firstSlidePosition,
    slidePositions.secondSlidePosition,
    slidePositions.thirdSlidePosition,
  ];

  const clickedSlidePosition = positions[clickedSlideIndex] ?? null;

  return clickedSlidePosition;
}
