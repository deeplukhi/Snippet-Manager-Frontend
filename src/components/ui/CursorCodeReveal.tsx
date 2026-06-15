import { useEffect, useRef } from 'react';

export function CursorCodeReveal() {
  const elRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: -999, y: -999 });
  const smooth = useRef({ x: -999, y: -999 });
  const raf = useRef(0);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const handleMouse = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handleMouse);

    const tick = () => {
      smooth.current.x += (pos.current.x - smooth.current.x) * 0.12;
      smooth.current.y += (pos.current.y - smooth.current.y) * 0.12;
      const v = `radial-gradient(400px circle at ${smooth.current.x}px ${smooth.current.y}px, black 30%, transparent 100%)`;
      el.style.maskImage = v;
      el.style.webkitMaskImage = v;
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMouse);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  const codeTexture = `
function initializeQuantumCore(config: MatrixConfig) {
  const vector = new Float32Array(1024);
  const tensor = tf.tensor2d(vector, [32, 32]);
  if (config.neuralLink) {
    await tensor.matMul(weights).relu();
  }
  return { status: 'synchronized', buffer: vector.buffer };
}
interface MatrixConfig {
  neuralLink: boolean;
  dimensions: number[];
  epsilon: number;
}
const syncSequence = () => {
  let entropy = Math.random() * 0.05;
  while(entropy < 1) {
    process.stdout.write(entropy.toString(16));
    entropy *= 1.2;
  }
}
  `.repeat(150);

  return (
    <div className="pointer-events-none fixed inset-0 z-40 select-none">
      <div ref={elRef} className="absolute inset-0">
        <div
          className="absolute w-[200vw] h-[200vh] -top-[50vh] -left-[50vw] opacity-[0.15] dark:opacity-[0.2]"
          style={{
            transform: 'perspective(1200px) rotateX(8deg) rotateY(-4deg) rotateZ(4deg) scale(1.2)',
            transformOrigin: '50% 50%',
          }}
        >
          <pre
            className="w-full h-full p-10 font-mono text-[11px] leading-relaxed whitespace-pre-wrap break-all text-black dark:text-white"
            aria-hidden="true"
          >
            {codeTexture}
          </pre>
        </div>
      </div>
    </div>
  );
}
