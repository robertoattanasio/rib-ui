import { cloneElement } from "react";

import type { CSSProperties, ReactElement, Ref } from "react";
import type { RenderProps } from "./render.type.js";

export const renderElement = ({
  render,
  fallback,
  props,
}: {
  render?: ReactElement;
  fallback: ReactElement;
  props: RenderProps;
}) => {
  const element = (render ?? fallback) as ReactElement<RenderProps>;
  const elementProps = element.props;

  return cloneElement(element, { ...mergeProps(props, elementProps), ref: mergeRef([props.ref, elementProps.ref]) });
};

export const mergeProps = (own: RenderProps, element: RenderProps) => {
  const merged: RenderProps = { ...own, ...element };

  Object.keys(element).forEach((key) => {
    if (isHandlerPair(key, own[key], element[key]))
      merged[key] = chainHandler(own[key] as Handler, element[key] as Handler);
  });

  merged.className = joinClassName(own.className as string, element.className as string);
  merged.style = mergeStyle(own.style as CSSProperties, element.style as CSSProperties);

  delete merged.ref;

  return merged;
};

export const mergeRef = (refList: (Ref<HTMLElement> | undefined)[]) => (node: HTMLElement | null) => {
  refList.forEach((ref) => assignRef(ref, node));
};

const assignRef = (ref: Ref<HTMLElement> | undefined, node: HTMLElement | null) => {
  if (typeof ref === "function") return void ref(node);
  if (ref) ref.current = node;
};

const isHandlerPair = (key: string, own: unknown, element: unknown) =>
  /^on[A-Z]/.test(key) && typeof own === "function" && typeof element === "function";

const chainHandler = (own: Handler, element: Handler) => (event: unknown) => {
  own(event);
  element(event);
};

const joinClassName = (own?: string, element?: string) => [own, element].filter(Boolean).join(" ") || undefined;

const mergeStyle = (own?: CSSProperties, element?: CSSProperties) => {
  if (!own && !element) return undefined;

  return { ...own, ...element };
};

type Handler = (event: unknown) => void;
