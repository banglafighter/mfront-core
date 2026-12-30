import type { ComponentProps, ComponentType, ElementType, ReactElement, ReactNode } from "mfront-runtime"

export type UINode = ReactNode
export type UIElement = ReactElement
export type UIElementType = ElementType
export type UIComponentProps<T extends UIElementType> = ComponentProps<T>
export type UIComponent<P = object> = ComponentType<P>
