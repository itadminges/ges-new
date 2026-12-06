import layoutParts from '../generated/layoutParts.json';

export function VideoModal() {
  if (!layoutParts.videoModalHtml) return null;
  return (
    <div dangerouslySetInnerHTML={{ __html: layoutParts.videoModalHtml }} />
  );
}
