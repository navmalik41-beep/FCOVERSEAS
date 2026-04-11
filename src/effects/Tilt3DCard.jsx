import { useTilt3D } from './useTilt3D';

/**
 * Wrapper component that adds 3D tilt effect to any child.
 * Applies perspective and transform-style but never touches layout/spacing.
 *
 * Props:
 * - className, style, children — standard React props (passed through)
 * - maxTilt, scale, glowColor, speed — tilt config
 * - as — element tag to render (default 'div')
 * - ...rest — all other props forwarded
 */
const Tilt3DCard = ({
  children,
  className = '',
  style = {},
  maxTilt,
  scale,
  glowColor,
  speed,
  as: Tag = 'div',
  ...rest
}) => {
  const { ref, onMouseMove, onMouseLeave } = useTilt3D({
    maxTilt,
    scale,
    glowColor,
    speed,
  });

  return (
    <Tag
      ref={ref}
      className={className}
      style={{ transformStyle: 'preserve-3d', ...style }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export default Tilt3DCard;
