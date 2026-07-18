import { useEffect, useRef, useState } from "react";
import StarBorder from "./StarBorder.jsx";

function GooeyNav({
  items = [],
  activeIndex,
  onChange,
  animationTime = 600,
  particleCount = 15,
  particleDistances = [72, 8],
  particleR = 88,
  timeVariance = 260,
  colors = [1, 2, 3, 1, 2, 3, 1, 4],
}) {
  const containerRef = useRef(null);
  const navRef = useRef(null);
  const filterRef = useRef(null);
  const textRef = useRef(null);
  const [internalActiveIndex, setInternalActiveIndex] = useState(activeIndex ?? 0);
  const currentActiveIndex = activeIndex ?? internalActiveIndex;

  const noise = (n = 1) => n / 2 - Math.random() * n;

  const getXY = (distance, pointIndex, totalPoints) => {
    const angle = ((360 + noise(8)) / totalPoints) * pointIndex * (Math.PI / 180);
    return [distance * Math.cos(angle), distance * Math.sin(angle)];
  };

  const createParticle = (i, t, d, r) => {
    const rotate = noise(r / 10);
    return {
      start: getXY(d[0], particleCount - i, particleCount),
      end: getXY(d[1] + noise(7), particleCount - i, particleCount),
      time: t,
      scale: 1 + noise(0.2),
      color: colors[Math.floor(Math.random() * colors.length)],
      rotate: rotate > 0 ? (rotate + r / 20) * 10 : (rotate - r / 20) * 10,
    };
  };

  const makeParticles = (element) => {
    const bubbleTime = animationTime * 2 + timeVariance;
    element.style.setProperty("--time", `${bubbleTime}ms`);

    for (let i = 0; i < particleCount; i += 1) {
      const t = animationTime * 2 + noise(timeVariance * 2);
      const p = createParticle(i, t, particleDistances, particleR);
      element.classList.remove("is-active");

      setTimeout(() => {
        const particle = document.createElement("span");
        const point = document.createElement("span");

        particle.classList.add("gooey-particle");
        particle.style.setProperty("--start-x", `${p.start[0]}px`);
        particle.style.setProperty("--start-y", `${p.start[1]}px`);
        particle.style.setProperty("--end-x", `${p.end[0]}px`);
        particle.style.setProperty("--end-y", `${p.end[1]}px`);
        particle.style.setProperty("--time", `${p.time}ms`);
        particle.style.setProperty("--scale", `${p.scale}`);
        particle.style.setProperty("--color", `var(--gooey-color-${p.color}, white)`);
        particle.style.setProperty("--rotate", `${p.rotate}deg`);

        point.classList.add("gooey-point");
        particle.appendChild(point);
        element.appendChild(particle);

        requestAnimationFrame(() => {
          element.classList.add("is-active");
        });

        setTimeout(() => {
          if (particle.parentElement === element) {
            element.removeChild(particle);
          }
        }, t);
      }, 30);
    }
  };

  const updateEffectPosition = (element) => {
    if (!containerRef.current || !filterRef.current || !textRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const pos = element.getBoundingClientRect();
    const styles = {
      left: `${pos.x - containerRect.x}px`,
      top: `${pos.y - containerRect.y}px`,
      width: `${pos.width}px`,
      height: `${pos.height}px`,
    };

    Object.assign(filterRef.current.style, styles);
    Object.assign(textRef.current.style, styles);
    textRef.current.innerText = element.innerText;
  };

  const activateItem = (element, index) => {
    if (!element) return;
    if (currentActiveIndex === index) return;

    setInternalActiveIndex(index);
    onChange?.(items[index], index);
    updateEffectPosition(element);

    filterRef.current?.querySelectorAll(".gooey-particle").forEach((particle) => {
      particle.remove();
    });

    if (textRef.current) {
      textRef.current.classList.remove("is-active");
      void textRef.current.offsetWidth;
      textRef.current.classList.add("is-active");
    }

    if (filterRef.current) {
      makeParticles(filterRef.current);
    }
  };

  useEffect(() => {
    if (!navRef.current || !containerRef.current) return undefined;

    const activeLi = navRef.current.querySelectorAll(".gooey-nav-item")[currentActiveIndex];
    if (activeLi) {
      updateEffectPosition(activeLi);
      textRef.current?.classList.add("is-active");
    }

    const resizeObserver = new ResizeObserver(() => {
      const currentActiveLi = navRef.current?.querySelectorAll(".gooey-nav-item")[currentActiveIndex];
      if (currentActiveLi) {
        updateEffectPosition(currentActiveLi);
      }
    });

    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, [currentActiveIndex, items]);

  return (
    <div className="gooey-nav" ref={containerRef}>
      <nav className="gooey-nav-track" aria-label="经历内容切换">
        <ul className="gooey-nav-list" ref={navRef}>
          {items.map((item, index) => (
            <StarBorder
              as="li"
              className={`gooey-nav-item ${currentActiveIndex === index ? "is-selected" : ""}`}
              color={currentActiveIndex === index ? "#56f5d0" : "#c9ff6a"}
              speed={currentActiveIndex === index ? "3.8s" : "5.6s"}
              thickness={3}
              key={item.value ?? item.label}
            >
              <button
                type="button"
                onClick={(event) => activateItem(event.currentTarget.closest(".gooey-nav-item"), index)}
              >
                {item.label}
              </button>
            </StarBorder>
          ))}
        </ul>
      </nav>
      <span className="gooey-effect gooey-filter" ref={filterRef} />
      <span className="gooey-effect gooey-text" ref={textRef} />
    </div>
  );
}

export default GooeyNav;
