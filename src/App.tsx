import './App.css'

import { BaseEditor, createEditor, Descendant, Editor, Path, Transforms, Element as SlateElement, Range, } from 'slate'
import { Slate, Editable, withReact, ReactEditor, RenderElementProps } from 'slate-react'
import { useState } from 'react'
import { CustomElement, CustomLinkElement, CustomText } from './types'




declare module 'slate' {
  interface CustomTypes {
    Editor: BaseEditor & ReactEditor
    Element: CustomElement
    Text: CustomText
  }
}

const initialValue: Descendant[] = [
  {
    text: 'Vivamus ac elit id lacus mattis fringilla sed scelerisque ligula. Donec eu magna urna. Morbi tincidunt luctus lacus, molestie varius odio interdum sed. Donec quam mi, ultricies vel volutpat eu, bibendum pellentesque purus. Cras vulputate facilisis gravida. Sed eget blandit enim. Phasellus vel neque turpis. Pellentesque accumsan mauris vel faucibus euismod. Morbi imperdiet tellus odio, et consectetur tellus ullamcorper vel.'
  },
  {
    type: 'inline',
    children: [
      { text: 'PPPP____ Vivamus ac elit id lacus mattis fringilla sed scelerisque ligula. Donec eu magna urna. Morbi tincidunt luctus lacus, molestie varius odio interdum sed. Donec quam mi, ultricies vel volutpat eu, bibendum pellentesque purus. Cras vulputate facilisis gravida. Sed eget blandit enim. Phasellus vel neque turpis.', },
      { text: 'Pellentesque accumsan mauris vel faucibus euismod. Morbi imperdiet tellus odio, et consectetur tellus ullamcorper vel.' }
    ]
  },
  {
    text: 'Vivamus ac elit id lacus mattis fringilla sed scelerisque ligula. Donec eu magna urna. Morbi tincidunt luctus lacus, molestie varius odio interdum sed. Donec quam mi, ultricies vel volutpat eu, bibendum pellentesque purus. Cras vulputate facilisis gravida. Sed eget blandit enim. Phasellus vel neque turpis. Pellentesque accumsan mauris vel faucibus euismod. Morbi imperdiet tellus odio, et consectetur tellus ullamcorper vel.'
  },
  {
    type: 'block',
    children: [
      { text: 'PPPP____ Vivamus ac elit id lacus mattis fringilla sed scelerisque ligula. Donec eu magna urna. Morbi tincidunt luctus lacus, molestie varius odio interdum sed. Donec quam mi, ultricies vel volutpat eu, bibendum pellentesque purus. Cras vulputate facilisis gravida. Sed eget blandit enim. Phasellus vel neque turpis.', },
      { text: 'Pellentesque accumsan mauris vel faucibus euismod. Morbi imperdiet tellus odio, et consectetur tellus ullamcorper vel.' }
    ]
  },
]

function App() {

  const [editor] = useState(() => withReact(createEditor()))
  const { isInline } = editor

  editor.isInline = element => {
    return ['inline', 'link'].includes(element.type) || isInline(element)
    // return element.type === 'inline' ? true : isInline(element)
  }

  const onAddTitle = () => {
    console.log('add title');
    if (editor.selection) {

      Transforms.wrapNodes(editor, { type: 'block', children: [{ text: '### ' }] }, {
        split: true
      })

      const parentPath = Path.parent(editor.selection.focus.path);

      const nextPath = Path.next(parentPath);
      // const precPath = Path.previous(parentPath)
      Transforms.insertText(editor, '### ', { at: editor.selection.anchor })
      // Transforms.insertNodes(
      //   editor,
      //   {
      //     type: 'paragraph',
      //     children: [{ text: '### ' }]
      //   },
      //   {
      //     at: parentPath,
      //     select: true // Focus on this node once inserted
      //   }
      // );
    } else {
      // editor.isInline = true
      Transforms.wrapNodes(editor, { type: 'inline', children: [{ text: '### ' }] })
      // Transforms.insertText(editor, '### ',)
    }
  }
  const onAddH1 = () => {
    console.log('h1');
    // Transforms.insertNodes(
    //   editor,
    //   { type: 'paragraph', children: [{ text: 'added' }] },
    //   { at: [editor.children.length] }
    // )
    // Transforms.insertFragment(editor, [{ type: 'paragraph', children: [] }])
    Transforms.insertText(editor, 'ii')
  }

  const onAddB = () => {
    console.log('h1');
    // Transforms.insertNodes(
    //   editor,
    //   { type: 'paragraph', children: [{ text: 'added' }] },
    //   { at: [editor.children.length] }
    // )
    Transforms.wrapNodes(editor, { type: 'inline', children: [{ text: 'wrap' }] }, { split: true })
    // clone to store selection
    // const previousSelection = Object.assign({}, editor.selection);

    // // restore selection
    // Transforms.select(editor, previousSelection)
    if (editor.selection) {
      console.log('sel');
      const parentPath = Path.parent(editor.selection.focus.path);


      const nextPath = Path.next(parentPath);
      // const precPath = Path.previous(parentPath)
      Transforms.insertNodes(
        editor,
        {
          type: 'block',
          children: [{ text: 'NEXT' }]
        },
        {
          at: nextPath,
          select: true // Focus on this node once inserted
        }
      );
      // Transforms.insertNodes(
      //   editor,
      //   {
      //     type: 'paragraph',
      //     children: [{ text: 'PREV' }]
      //   },
      //   {
      //     at: precPath,
      //     select: true // Focus on this node once inserted
      //   }
      // );

    }
  }

  const wrapLink = (editor: BaseEditor & ReactEditor, url: string) => {
    if (isLinkActive(editor)) {
      unwrapLink(editor)
    }

    const { selection } = editor
    const isCollapsed = selection && Range.isCollapsed(selection)
    const link: CustomLinkElement = {
      type: 'link',
      url,
      children: isCollapsed ? [{ text: '**' }, { text: url }, { text: '&&' }] : [],
    }

    if (isCollapsed) {
      Transforms.insertNodes(editor, link)
    } else {
      Transforms.wrapNodes(editor, link, { split: true })
      Transforms.collapse(editor, { edge: 'end' })
    }
  }

  const isLinkActive = (editor: BaseEditor & ReactEditor) => {
    const [link] = Editor.nodes(editor, {
      match: n =>
        !Editor.isEditor(n) && SlateElement.isElement(n) && n.type === 'link',
    })
    return !!link
  }

  const unwrapLink = (editor: BaseEditor & ReactEditor) => {
    Transforms.unwrapNodes(editor, {
      match: n =>
        !Editor.isEditor(n) && SlateElement.isElement(n) && n.type === 'link',
    })
  }

  const onWrapLink = () => {
    if (editor.selection) {
      wrapLink(editor, 'here.com')
    }
  }

  // Put this at the start and end of an inline component to work around this Chromium bug:
  // https://bugs.chromium.org/p/chromium/issues/detail?id=1249405
  const InlineChromiumBugfix = () => (
    <span
      contentEditable={false}
      style={{ fontSize: '0px' }}
    >
      ${String.fromCodePoint(160) /* Non-breaking space */}
    </span>
  )
  const Element = (props: RenderElementProps) => {
    const { attributes, children, element } = props
    switch (element.type) {
      case 'link':
        return <a href={element.url}  {...attributes} className='link'>
          <InlineChromiumBugfix />
          {children}
          <InlineChromiumBugfix />
        </a>
      case 'inline':
        return <span className='inline' {...attributes}>
          <InlineChromiumBugfix />
          {children}
          <InlineChromiumBugfix />
        </span>
      // return <LinkComponent {...props} />
      case 'block':
        // return <EditableButtonComponent {...props} />
        return <div {...attributes} className='block'>
          {children}
        </div>
      default:
        return <p {...attributes}>{children}</p>
    }
  }

  return (
    <div className="App">
      <div className="editor">
        <Slate editor={editor} value={initialValue}>
          <div className="controls">
            <button onClick={onWrapLink}>W</button>
            <button onClick={onAddTitle}>H</button>
            <button onClick={onAddH1}>H1</button>
            <button onClick={onAddB}>B</button>
            <button onClick={() => console.log(editor.children)}>Node</button>
          </div>
          <Editable renderElement={props => <Element {...props} />} />
        </Slate>
      </div >
    </div >
  )
}

export default App
