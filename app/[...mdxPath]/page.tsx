import type { Metadata } from 'next';
import { generateStaticParamsFor, importPage } from 'nextra/pages';
import type { BlogMetadata } from 'nextra-theme-blog';

import { useMDXComponents as getMDXComponents } from '../../mdx-components';

export const generateStaticParams = generateStaticParamsFor('mdxPath');

interface PageProps {
  params: Promise<{ mdxPath: string[] }>;
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const params = await props.params;
  const { metadata } = await importPage(params.mdxPath);
  return {
    ...metadata,
    title: `Young's Toy Box | ${metadata.title}`,
  };
}

const Wrapper = getMDXComponents().wrapper;

export default async function Page(props: PageProps) {
  const params = await props.params;
  const { default: MDXContent, toc, metadata, sourceCode } = await importPage(params.mdxPath);
  const blogMetadata = metadata as BlogMetadata;
  const hasMeta = Boolean(
    params.mdxPath.length > 1 ||
      blogMetadata.date ||
      blogMetadata.author ||
      blogMetadata.tags?.length ||
      blogMetadata.readingTime,
  );

  if (!hasMeta) {
    return (
      <>
        <h1>{metadata.title}</h1>
        <MDXContent {...props} params={params} />
      </>
    );
  }

  return (
    <Wrapper toc={toc} metadata={metadata} sourceCode={sourceCode}>
      <MDXContent {...props} params={params} />
    </Wrapper>
  );
}
