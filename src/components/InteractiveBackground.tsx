import React, { useEffect, useRef } from 'react';

export default function InteractiveBackground() {
  const interBubbleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let curX = 0;
    let curY = 0;
    let tgX = 0;
    let tgY = 0;

    const onMouseMove = (event: MouseEvent) => {
      tgX = event.clientX;
      tgY = event.clientY;
    };

    window.addEventListener('mousemove', onMouseMove);

    const move = () => {
      curX += (tgX - curX) / 20;
      curY += (tgY - curY) / 20;
      if (interBubbleRef.current) {
        interBubbleRef.current.style.transform = `translate(${Math.round(curX)}px, ${Math.round(curY)}px)`;
      }
      requestAnimationFrame(move);
    };

    move();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-[-1]">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-gradient-to-br from-indigo-600/30 to-purple-600/30 blur-[100px] mix-blend-screen animate-blob" />
        <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-gradient-to-br from-fuchsia-600/30 to-pink-600/30 blur-[100px] mix-blend-screen animate-blob animation-delay-2000" />
        <div className="absolute bottom-[-10%] left-[20%] w-[40%] h-[40%] rounded-full bg-gradient-to-br from-blue-600/30 to-cyan-600/30 blur-[100px] mix-blend-screen animate-blob animation-delay-4000" />
        <div className="absolute bottom-[10%] right-[20%] w-[30%] h-[30%] rounded-full bg-gradient-to-br from-violet-600/20 to-indigo-600/20 blur-[100px] mix-blend-screen animate-blob" />
        
        {/* Interactive mouse blob */}
        <div 
          ref={interBubbleRef}
          className="absolute top-[-20%] left-[-20%] w-[40%] h-[40%] rounded-full bg-gradient-to-br from-sky-500/30 to-indigo-500/30 blur-[100px] mix-blend-screen"
        />
      </div>
    </div>
  );
}
