export const isLayerSupported = () =>
  typeof HTMLDialogElement !== "undefined" && typeof HTMLDialogElement.prototype.showModal === "function";

export const showLayer = ({ layer, onShown }: { layer: HTMLDialogElement; onShown: () => void }) => {
  void layer.offsetWidth;
  onShown();
};
