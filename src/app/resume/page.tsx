import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/sections/Footer";
import { resumeTemplate } from "@content/resume";
import { isTemplate, templates } from "@/components/resume/templates";

export const metadata = {
  title: "Resume - Md. Maruf Bin Salim Bhuiyan",
  description:
    "Software engineer in Dhaka - multi-tenant SaaS backends, domain-specific editors, and the APIs behind them.",
};

const PDF = "/md-maruf-bin-salim-bhuiyan-resume";

/**
 * The same markup is what gets printed to the downloadable PDF, so the two can't
 * drift. The layout is ?template=CODE, falling back to `resumeTemplate` in
 * content/resume.ts when that's missing or unknown.
 */
export default async function ResumePage({ searchParams }: PageProps<"/resume">) {
  const { template } = await searchParams;
  const code = isTemplate(template) ? template : resumeTemplate;
  const Template = templates[code];
  const pdf = code === resumeTemplate ? `${PDF}.pdf` : `${PDF}-${code}.pdf`;

  return (
    <>
      <div className="print:hidden">
        <Nav />
      </div>

      {/* the data attributes tell the PDF script which templates to print */}
      <main
        className="site-px flex-1 py-12 print:p-0"
        data-templates={Object.keys(templates).join(",")}
        data-default-template={resumeTemplate}
      >
        <div className="mx-auto max-w-[210mm]">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 print:hidden">
            <Link
              href="/"
              className="text-sm text-neutral-500 hover:opacity-60 dark:text-neutral-400"
            >
              ← Back to the story
            </Link>
            <a
              href={pdf}
              // every template saves under the same name, whatever file it came from
              download={`${PDF.slice(1)}.pdf`}
              className="text-sm underline decoration-1 underline-offset-4 hover:opacity-60"
            >
              Download PDF
            </a>
          </div>

          <Template />
        </div>
      </main>

      <div className="print:hidden">
        <Footer />
      </div>
    </>
  );
}
