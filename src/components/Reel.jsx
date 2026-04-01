export default function Reel({ symbol, isSpinning }) {
  return (
    <div className={`reel ${isSpinning ? 'spinning' : ''}`}>
      <span>{symbol}</span>
    </div>
  );
}