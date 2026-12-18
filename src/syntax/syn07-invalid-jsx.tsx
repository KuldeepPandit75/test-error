// [ERR-SYN-07] Syntax Error: JSX element has no corresponding closing tag
export function BrokenComponent() {
  return (
    <div>
      <span>Hello World</span>
    </div>
  );
}
