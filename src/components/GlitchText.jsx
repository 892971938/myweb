export default function GlitchText({
  children,
  speed = 0.5,
  enableShadows = true,
  enableOnHover = false,
  className = "",
}) {
  const inlineStyles = {
    "--after-duration": `${speed * 3}s`,
    "--before-duration": `${speed * 2}s`,
    "--after-shadow": enableShadows ? "-5px 0 rgba(255, 60, 92, 0.9)" : "none",
    "--before-shadow": enableShadows ? "5px 0 rgba(86, 245, 208, 0.9)" : "none",
  };

  return (
    <div
      style={inlineStyles}
      data-text={children}
      data-hover-only={enableOnHover ? "true" : "false"}
      className={`glitch-text ${className}`}
    >
      {children}
    </div>
  );
}
