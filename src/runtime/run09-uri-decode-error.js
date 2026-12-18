// [ERR-RUN-09] Runtime Error: URIError - URI malformed in decodeURIComponent
export function decodeMalformedUri() {
  return decodeURIComponent("%E0%A4%A");
}
