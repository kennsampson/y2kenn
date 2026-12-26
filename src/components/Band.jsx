import Dots from './Dots.jsx';

// The tinted, dotted block behind each page's heading.
export default function Band({ tone = 'ice', className = '', children }) {
  return (
    <header className={`band band-${tone}`}>
      <div className="band-shape">
        <Dots cols={20} rows={18} />
      </div>
      <div className={`wrap band-content ${className}`}>{children}</div>
    </header>
  );
}
