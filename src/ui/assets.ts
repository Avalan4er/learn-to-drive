import { assetPath, type ImageRef } from "../content/types";

const svgUrls = import.meta.glob("../content/assets/**/*.svg", {
  query: "?url",
  import: "default",
  eager: true,
}) as Record<string, string>;

/** Maps an asset reference to its built URL. Content validation guarantees the file exists. */
export function assetUrl(ref: ImageRef): string {
  const url = svgUrls[`../content/${assetPath(ref)}`];
  if (!url) throw new Error(`Missing asset: ${assetPath(ref)}`);
  return url;
}
