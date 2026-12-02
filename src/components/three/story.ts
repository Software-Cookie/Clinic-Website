/** Scroll state shared with the render loop. Mutated directly so scrolling never re-renders React. */
export const story = {
  dolly: 0, // hero scrolled away
  flaw: 0, // the problem appears
  reveal: 0, // the solution opens the object
  focus: 0, // selected service
  exit: 0, // leaving the story
  px: 0,
  py: 0,
};
