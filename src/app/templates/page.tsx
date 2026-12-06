import { Templates } from "@/components/sections/Templates";
import { createPageMetadata } from "@/data/seo";

export const metadata = createPageMetadata("/templates", "Website templates");

export default function Page() {
  return (
    <>
      <Templates />
    </>
  );
}
