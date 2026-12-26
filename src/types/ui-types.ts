import type { ReactNode, ReactElement, ElementType, ComponentType, ComponentProps } from "mfront-runtime"

export type UINode = ReactNode
export type UIElement = ReactElement
export type UIElementType = ElementType
export type UIComponent<P> = ComponentType<P>
export type UIComponentProps<T extends UIElementType> = ComponentProps<T>

/*
Usage examples (TSX)

// UINode: a label can be text, JSX or empty.
const label: UINode = "Save"
const richLabel: UINode = <strong>Save</strong>
const emptyLabel: UINode = null

// UIElement: pass one element that is already created.
const icon: UIElement = <span aria-hidden="true">✓</span>

// UIElementType: choose which tag or component to render.
const Tag: UIElementType = "button"
const action = <Tag>{label}</Tag>

// UIComponent<P>: pass a component that will receive these props.
type ButtonProps = { label: UINode; icon?: UIElement }
const Button: UIComponent<ButtonProps> = ({ label, icon }) => (
    <button>{icon}{label}</button>
)

// UIComponentProps<T>: reuse the props of an existing component or HTML tag.
type SaveButtonProps = UIComponentProps<typeof Button>
const saveProps: SaveButtonProps = { label: richLabel, icon }
const saveButton = <Button {...saveProps} />

type NativeButtonProps = UIComponentProps<"button">
const nativeProps: NativeButtonProps = { type: "submit", disabled: true }
*/
