interface ExternalLinkProps {
  href: string;
  className?: string;
  children: React.ReactNode;
}

const ExternalLink = ({
  href,
  className = "text-link",
  children,
}: ExternalLinkProps) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
    {children}
    <span className="sr-only"> (opens in a new tab)</span>
  </a>
);

export default ExternalLink;
