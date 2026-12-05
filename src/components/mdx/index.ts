// Components available in every post and project without an import line.
// Used as <Content components={mdxComponents} /> in the post and project pages.
import Figure from "./Figure.astro";
import Flow from "./Flow.astro";
import Callout from "./Callout.astro";
import Diagram from "./Diagram.astro";
import Badge from "./Badge.astro";
import Roadmap from "./Roadmap.astro";
import Columns from "./Columns.astro";
import Table from "./Table.astro";

export const mdxComponents = { Figure, Flow, Callout, Diagram, Badge, Roadmap, Columns, table: Table };
