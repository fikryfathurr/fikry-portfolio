export default function GlassCard({ as: Element = "div", className = "", children, ...props }) {
  return (
    <Element className={`glass ${className}`.trim()} {...props}>
      {children}
    </Element>
  );
}
