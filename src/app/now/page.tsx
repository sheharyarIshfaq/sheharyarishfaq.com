import home from "@content/home.json";
import pages from "@content/pages.json";
import { PageHeader } from "@/components/ui/PageHeader";
import { pageMetadata } from "@/lib/metadata";

const { title, text } = home.now;
const { sub, description } = pages.now;

export const metadata = pageMetadata({ title, description, path: "/now" });

export default function NowPage() {
  return (
    <main id="main" className="container-page pb-20">
      <PageHeader title={title} sub={sub}>
        <p>{text}</p>
      </PageHeader>
    </main>
  );
}
