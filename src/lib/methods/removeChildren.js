/**Create a remove children and export the function */
export function removeChildren(element) {
  if (!(element instanceof HTMLElement)) {
    console.error("Provided element is not a valid HTMLElement");
    return; // Exit the function if the element is invalid
  }

  element.replaceChildren(...[]);
}