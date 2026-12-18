// [ERR-BLD-06] Build Error: Importing missing CSS module during bundle compilation
import "./missing-styles.css";

export function StyledBrokenBox() {
  return <div className="missing-box">Broken CSS Import</div>;
}
