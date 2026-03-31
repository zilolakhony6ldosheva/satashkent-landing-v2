type HtmlFragmentProps = {
  html: string;
};

export function HtmlFragment({ html }: HtmlFragmentProps) {
  return <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: html }} />;
}
