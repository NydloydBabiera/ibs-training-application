interface SectionLayoutProps {
  left: React.ReactNode;
  right: React.ReactNode;
}

export default function SectionLayout({ left, right }: SectionLayoutProps) {
  return (
    <div className="main-panel">
      <div className="left-section">{left}</div>
      <div className="right-section">{right}</div>
    </div>
  );
}
