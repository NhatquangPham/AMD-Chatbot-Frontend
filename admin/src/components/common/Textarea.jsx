export default function Textarea({ className = "", ...props }) {
  return <textarea className={`control min-h-24 resize-y ${className}`} {...props} />;
}

