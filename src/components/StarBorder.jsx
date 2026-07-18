const StarBorder = ({
  as: Component = "button",
  className = "",
  color = "#56f5d0",
  speed = "5s",
  thickness = 2,
  children,
  style,
  ...rest
}) => (
  <Component
    className={`star-border ${className}`}
    style={{
      "--star-color": color,
      "--star-speed": speed,
      "--star-thickness": `${thickness}px`,
      ...style,
    }}
    {...rest}
  >
    <span className="star-border-orbit star-border-orbit-bottom" aria-hidden="true" />
    <span className="star-border-orbit star-border-orbit-top" aria-hidden="true" />
    <span className="star-border-content">{children}</span>
  </Component>
);

export default StarBorder;
