import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { componentsConfig } from "@/config/components";
import { ComponentPreview } from "@/components/component-previews";
import { ComponentPageLayout } from "@/components/layout/component-page-layout";
import { getComponentDocData } from "@/config/component-docs";
import { PropsTable } from "@/components/docs";
import { checkIsMobileDevice } from "@/lib/device";

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const component = componentsConfig.find(
    (c) => c.href === `/docs/components/${slug}` || c.slug === slug
  );

  if (!component || !component.enabled) {
    return {};
  }

  const docData = getComponentDocData(slug);
  return {
    title: component.name,
    description:
      typeof docData.description === "string"
        ? docData.description
        : component.description,
    alternates: {
      canonical: `/docs/components/${slug}`,
    },
  };
}

export function generateStaticParams() {
  return componentsConfig
    .filter((component) => component.enabled)
    .map((component) => ({
      slug: component.href.split("/").pop() || component.slug,
    }));
}

export default async function DynamicComponentPage(props: { params: Promise<{ slug: string }> }) {
  const isMobile = await checkIsMobileDevice();
  const { slug } = await props.params;

  const component = componentsConfig.find(
    (c) => c.href === `/docs/components/${slug}` || c.slug === slug
  );

  if (!component || !component.enabled) {
    notFound();
  }

  const docData = getComponentDocData(slug);
  const propsTable = docData.propGroups ? (
    <PropsTable groups={docData.propGroups} />
  ) : undefined;

  return (
    <ComponentPageLayout
      title={component.name}
      description={docData.description || component.description}
      slug={slug}
      codeContent={docData.codeContent}
      usageCode={docData.usageCode}
      codes={docData.codes}
      tocItems={docData.tocItems}
      dependencies={docData.dependencies}
      propsTable={propsTable}
      isMobileDevice={isMobile}
    >
      <ComponentPreview name={component.name} slug={slug} />
    </ComponentPageLayout>
  );
}
