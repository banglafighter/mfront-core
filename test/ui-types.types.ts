import type { UINode, UIElement, UIElementType, UIComponent, UIComponentProps } from "mfront-core"

type AcceptsNode<T extends UINode> = T
type AcceptsElement<T extends UIElement> = T
type AcceptsTarget<T extends UIElementType> = T
type LabelProps = { label: string; icon?: UIElement }
type Label = UIComponent<LabelProps>
type Forwarded = UIComponentProps<Label>

type Children = AcceptsNode<["Title", UIElement, null]>
type Element = AcceptsElement<UIElement>
type Targets = AcceptsTarget<"button" | Label>
type ButtonType = UIComponentProps<"button">["type"]
type AcceptsButton<T extends ButtonType> = T
type AcceptsProps<T extends Forwarded> = T
type ValidLabel = AcceptsProps<{ label: string }>

// @ts-expect-error Text is renderable but is not an element.
type TextElement = AcceptsElement<string>
// @ts-expect-error A component definition must be rendered before it becomes a node.
type ComponentAsNode = AcceptsNode<Label>
// @ts-expect-error A number cannot be used as a tag or component.
type NumberTarget = AcceptsTarget<number>
// @ts-expect-error A wrapper must still supply the required label.
type MissingLabel = AcceptsProps<{}>
// @ts-expect-error Native button props must reject unsupported button types.
type InvalidButton = AcceptsButton<"invalid">
