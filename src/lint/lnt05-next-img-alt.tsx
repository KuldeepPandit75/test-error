// [ERR-LNT-05] Linting Error: @next/next/no-img-element and jsx-a11y/alt-text
export function BrokenLintImage() {
  return (
    <div>
      <img src="/next.svg" alt="" />
    </div>
  );
}