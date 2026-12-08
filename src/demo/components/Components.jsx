import {
  Skeleton,
  SkeletonText,
  SkeletonAvatar,
  SkeletonAvatarGroup,
  SkeletonCard,
  SkeletonTable,
} from '../../lib/index.js';
import Section, { Specimen } from './Section.jsx';
import CodeBlock from './CodeBlock.jsx';

export function TextSection() {
  return (
    <Section id="text" index="02" title="Text" intro="Paragraphs, headings and inline runs. Line widths vary naturally — and identically on every render, so SSR never mismatches.">
      <div className="specimens">
        <Specimen title="Paragraph" note="lines={4}" code={<CodeBlock code={`<SkeletonText lines={4} />`} />}>
          <SkeletonText lines={4} />
        </Specimen>
        <Specimen title="With heading" note="heading · lastLineWidth" code={<CodeBlock code={`<SkeletonText heading lines={3} lastLineWidth="40%" />`} />}>
          <SkeletonText heading lines={3} lastLineWidth="40%" />
        </Specimen>
        <Specimen title="Inside real typography" note="height follows font-size" code={<CodeBlock code={`<h3><Skeleton width="70%" /></h3>
<p><Skeleton count={2.6} /></p>`} />}>
          <h3 className="demo-h3"><Skeleton width="70%" /></h3>
          <p className="demo-p"><Skeleton count={2.6} /></p>
        </Specimen>
        <Specimen title="Inline" note="inline · count" code={<CodeBlock code={`Price: <Skeleton inline width={60} /> · Stock: <Skeleton inline width={36} />`} />}>
          <p className="demo-p">
            Price: <Skeleton inline width={60} /> &nbsp;·&nbsp; Stock: <Skeleton inline width={36} />
          </p>
        </Specimen>
      </div>
    </Section>
  );
}

export function AvatarSection() {
  return (
    <Section id="avatars" index="03" title="Avatars" intro="Three shapes, any size, optional status dot, name lines and overlapping groups.">
      <div className="specimens">
        <Specimen title="Shapes & sizes" code={<CodeBlock code={`<SkeletonAvatar size={56} />
<SkeletonAvatar size={56} shape="rounded" />
<SkeletonAvatar size={56} shape="square" />
<SkeletonAvatar size={40} status />`} />}>
          <div className="row-center">
            <SkeletonAvatar size={56} />
            <SkeletonAvatar size={56} shape="rounded" />
            <SkeletonAvatar size={56} shape="square" />
            <SkeletonAvatar size={40} status />
            <SkeletonAvatar size={28} />
          </div>
        </Specimen>
        <Specimen title="With text" note="withText · textLines" code={<CodeBlock code={`<SkeletonAvatar size={44} withText />
<SkeletonAvatar size={44} withText textLines={1} shape="rounded" />`} />}>
          <div className="col-gap">
            <SkeletonAvatar size={44} withText />
            <SkeletonAvatar size={44} withText textLines={1} shape="rounded" />
          </div>
        </Specimen>
        <Specimen title="Group" note="SkeletonAvatarGroup" code={<CodeBlock code={`<SkeletonAvatarGroup count={5} size={36} />`} />}>
          <div className="row-center">
            <SkeletonAvatarGroup count={5} size={36} />
            <Skeleton inline width={70} height={12} />
          </div>
        </Specimen>
      </div>
    </Section>
  );
}

export function CardSection() {
  return (
    <Section id="cards" index="04" title="Cards" intro="Compose media, author, body and actions — vertical or horizontal.">
      <div className="specimens specimens--cards">
        <Specimen title="Media card" code={<CodeBlock code={`<SkeletonCard media lines={2} footer />`} />}>
          <SkeletonCard media lines={2} footer />
        </Specimen>
        <Specimen title="Social post" code={<CodeBlock code={`<SkeletonCard media={false} avatar title={false} lines={3} actions={2} />`} />}>
          <SkeletonCard media={false} avatar title={false} lines={3} actions={2} />
        </Specimen>
        <Specimen wide title="Horizontal" note={'layout="horizontal"'} code={<CodeBlock code={`<SkeletonCard layout="horizontal" mediaWidth={180} lines={2} actions={1} />`} />}>
          <SkeletonCard layout="horizontal" mediaWidth={180} lines={2} actions={1} />
        </Specimen>
      </div>
    </Section>
  );
}

export function TableSection() {
  return (
    <Section id="tables" index="05" title="Tables" intro="CSS-grid rows that line up with your real table. Checkbox, avatar and action columns are built in.">
      <div className="specimens">
        <Specimen wide title="Admin list" note="checkbox · avatarColumn · actions" code={<CodeBlock code={`<SkeletonTable rows={5} columns={4} checkbox avatarColumn actions />`} />}>
          <SkeletonTable rows={5} columns={4} checkbox avatarColumn actions />
        </Specimen>
        <Specimen wide title="Compact & striped" note="custom column template" code={<CodeBlock code={`<SkeletonTable
  rows={4}
  columns={4}
  density="compact"
  striped
  columnTemplate="2fr 1fr 1fr 80px"
/>`} />}>
          <SkeletonTable rows={4} columns={4} density="compact" striped columnTemplate="2fr 1fr 1fr 80px" />
        </Specimen>
      </div>
    </Section>
  );
}
