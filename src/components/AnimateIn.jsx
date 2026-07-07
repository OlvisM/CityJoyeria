import { useEffect, useRef, useState } from 'react';

export function useInView(options = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (options.once !== false) observer.unobserve(el);
        } else if (options.once === false) {
          setInView(false);
        }
      },
      { threshold: options.threshold || 0.15, ...options }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, inView];
}

export function AnimateIn({ children, delay = 0, direction = 'up', className = '', style = {} }) {
  const [ref, inView] = useInView();

  const transforms = {
    up: 'translateY(40px)',
    down: 'translateY(-40px)',
    left: 'translateX(-40px)',
    right: 'translateX(40px)',
    scale: 'scale(0.92)',
    none: 'none',
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : transforms[direction],
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s cubic-bezier(0.34, 1.20, 0.64, 1) ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function MagBtn({ children, href, style }) {
  const { md } = useBreakpoint();
  const ref = useRef(null);
  const mx = useMotionValue(0); const my = useMotionValue(0);
  const sx = useSpring(mx,{stiffness:200,damping:20});
  const sy = useSpring(my,{stiffness:200,damping:20});
  const onMove = e => {
    if (md || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX-r.left-r.width/2)*0.3);
    my.set((e.clientY-r.top-r.height/2)*0.3);
  };
  const onLeave = () => { mx.set(0); my.set(0); };
  const Tag = href ? "a" : "button";
  return (
    <motion.div ref={ref} style={{x:sx,y:sy,display:"inline-block"}}
      onMouseMove={onMove} onMouseLeave={onLeave}>
      <Tag href={href} style={style}
        target={href?.startsWith("http")?"_blank":undefined}
        rel={href?.startsWith("http")?"noopener noreferrer":undefined}>
        {children}
      </Tag>
    </motion.div>
  );
}