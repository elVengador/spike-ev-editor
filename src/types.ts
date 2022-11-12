import { Descendant } from "slate"

export type CustomText = { text: string }

export type CustomBlockElement = {
    type: 'block',
    children: Descendant[]
}

export type CustomInlineElement = {
    type: 'inline',
    children: Descendant[]
}

export type CustomLinkElement = {
    type: 'link',
    url: string,
    children: Descendant[]
}

export type CustomElement =
    | CustomBlockElement
    | CustomInlineElement
    | CustomLinkElement