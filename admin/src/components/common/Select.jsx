export default function Select({ className = "", children, ...props }) {
  return <select className={`control ${className}`} {...props}>{children}</select>;
}

