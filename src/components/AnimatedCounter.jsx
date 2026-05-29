import { useRef } from 'react';
import CountUp from 'react-countup';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

// Handle CJS/ESM interop where default export is nested under .default
const CountUpComponent = typeof CountUp === 'function' || (typeof CountUp === 'object' && CountUp.$$typeof)
  ? CountUp
  : (CountUp.default || CountUp);

export default function AnimatedCounter({
  end,
  suffix = '',
  label,
  light = false,
}) {
  const [ref, isVisible] = useScrollAnimation(0.3);
  const countRef = useRef(null);

  return (
    <div ref={ref} className="text-center">
      <div
        className={`font-outfit text-4xl sm:text-5xl font-bold mb-2 ${
          light ? 'text-white' : 'gradient-text'
        }`}
      >
        {isVisible ? (
          <CountUpComponent
            ref={countRef}
            start={0}
            end={end}
            duration={2.5}
            suffix={suffix}
            enableScrollSpy={false}
          />
        ) : (
          <span>0{suffix}</span>
        )}
      </div>
      <p
        className={`text-sm sm:text-base font-medium ${
          light ? 'text-gray-300' : 'text-gray-500'
        }`}
      >
        {label}
      </p>
    </div>
  );
}
