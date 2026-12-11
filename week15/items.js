const ITEMS = [
  {
    id: "heading",
    title: "제목 (Heading)",
    syntax: "# 제목 1\n## 제목 2",
    support: { common: "yes", github: "yes", obsidian: "yes", vscode: "yes" }
  },
  {
    id: "emphasis",
    title: "강조 (Emphasis)",
    syntax: "*이탈릭*\n**굵게**",
    support: { common: "yes", github: "yes", obsidian: "yes", vscode: "yes" }
  },
  {
    id: "list",
    title: "목록 (List)",
    syntax: "- 항목 1\n- 항목 2",
    support: { common: "yes", github: "yes", obsidian: "yes", vscode: "yes" }
  },
  {
    id: "link",
    title: "링크 (Link)",
    syntax: "[Google](https://google.com)",
    support: { common: "yes", github: "yes", obsidian: "yes", vscode: "yes" }
  },
  {
    id: "image",
    title: "이미지 (Image)",
    syntax: "![Alt Text](https://via.placeholder.com/150)",
    support: { common: "yes", github: "yes", obsidian: "yes", vscode: "yes" }
  },
  {
    id: "blockquote",
    title: "인용 (Blockquote)",
    syntax: "> 인용문입니다.",
    support: { common: "yes", github: "yes", obsidian: "yes", vscode: "yes" }
  },
  {
    id: "code-block",
    title: "코드 블록 (Code Block)",
    syntax: "```js\nconsole.log('hello');\n```",
    support: { common: "yes", github: "yes", obsidian: "yes", vscode: "yes" }
  },
  {
    id: "hr",
    title: "수평선 (Horizontal Rule)",
    syntax: "---",
    support: { common: "yes", github: "yes", obsidian: "yes", vscode: "yes" }
  },
  {
    id: "table",
    title: "표 (Table)",
    syntax: "| 헤더 | 내용 |\n| --- | --- |\n| A | B |",
    support: { common: "no", github: "yes", obsidian: "yes", vscode: "yes" },
    notes: { common: "표 형식이 텍스트로 출력됩니다." }
  },
  {
    id: "task-list",
    title: "체크박스 (Task List)",
    syntax: "- [ ] 할 일\n- [x] 끝난 일",
    support: { common: "no", github: "diff", obsidian: "yes", vscode: "yes" },
    notes: { common: "기본 문법이 아니라 [x] 글자 그대로 보인다.", github: "GitHub에서는 체크박스로 렌더링되지만 diff 모드 등에서는 다르게 보일 수 있음" }
  },
  {
    id: "strikethrough",
    title: "취소선 (Strikethrough)",
    syntax: "~~취소선~~",
    support: { common: "no", github: "yes", obsidian: "yes", vscode: "yes" },
    notes: { common: "취소선이 적용되지 않습니다." }
  },
  {
    id: "auto-link",
    title: "자동 링크 (Auto-link)",
    syntax: "<https://google.com>",
    support: { common: "no", github: "yes", obsidian: "yes", vscode: "yes" },
    notes: { common: "자동으로 링크로 변환되지 않습니다." }
  },
  {
    id: "footnote",
    title: "각주 (Footnote)",
    syntax: "참조[^1]\n[^1]: 각주 내용",
    support: { common: "no", github: "yes", obsidian: "yes", vscode: "ext" },
    notes: { common: "각주가 작동하지 않습니다.", vscode: "확장 프로그램이 필요할 수 있습니다." }
  },
  {
    id: "callout",
    title: "콜아웃 (Callout)",
    syntax: "> [!NOTE]\n> 정보입니다.",
    support: { common: "no", github: "no", obsidian: "yes", vscode: "no" },
    notes: { common: "일반 인용문으로 표시됩니다.", github: "지원되지 않습니다.", vscode: "일반 인용문으로 표시됩니다." }
  },
  {
    id: "details",
    title: "접기 (Details)",
    syntax: "<details>\n<summary>제목</summary>\n내용\n</details>",
    support: { common: "yes", github: "yes", obsidian: "yes", vscode: "yes" }
  },
  {
    id: "mermaid",
    title: "Mermaid",
    syntax: "```mermaid\ngraph TD;\nA-->B;\n```",
    support: { common: "no", github: "yes", obsidian: "yes", vscode: "ext" },
    notes: { common: "코드로 표시됩니다.", vscode: "Mermaid 관련 확장이 필요합니다." }
  },
  {
    id: "math",
    title: "수식 (Math)",
    syntax: "$E=mc^2$",
    support: { common: "no", github: "no", obsidian: "yes", vscode: "ext" },
    notes: { common: "텍스트로 표시됩니다.", github: "지원되지 않습니다.", vscode: "MathJax 등의 확장이 필요합니다." }
  },
  {
    id: "wiki-link",
    title: "위키 링크 (Wiki Link)",
    syntax: "[[Wiki Link]]",
    support: { common: "no", github: "no", obsidian: "yes", vscode: "no" },
    notes: { common: "텍스트로 표시됩니다.", github: "지원되지 않습니다.", vscode: "텍스트로 표시됩니다." }
  },
  {
    id: "embed",
    title: "임베드 (Embed)",
    syntax: "![[image.png]]",
    support: { common: "no", github: "no", obsidian: "yes", vscode: "no" },
    notes: { common: "텍스트로 표시됩니다.", github: "지원되지 않습니다.", vscode: "텍스트로 표시됩니다." }
  },
  {
    id: "tag",
    title: "태그 (Tag)",
    syntax: "#태그",
    support: { common: "no", github: "yes", obsidian: "yes", vscode: "no" },
    notes: { common: "단순 텍스트입니다.", vscode: "단순 텍스트입니다." }
  },
  {
    id: "highlight",
    title: "하이라이트 (Highlight)",
    syntax: "==하이라이트==",
    support: { common: "no", github: "no", obsidian: "yes", vscode: "no" },
    notes: { common: "텍스트로 표시됩니다.", github: "지원되지 않습니다.", vscode: "텍스트로 표시됩니다." }
  },
  {
    id: "comment",
    title: "주석 (Comment)",
    syntax: "%% 주석 %%",
    support: { common: "no", github: "no", obsidian: "yes", vscode: "no" },
    notes: { common: "텍스트로 표시됩니다.", github: "지원되지 않습니다.", vscode: "텍스트로 표시됩니다." }
  }
];