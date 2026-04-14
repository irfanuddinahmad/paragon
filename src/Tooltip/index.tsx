import React from 'react';
import classNames from 'classnames';
import BaseTooltip, { type TooltipProps as BaseTooltipProps } from 'react-bootstrap/Tooltip';
import { type Placement } from 'react-bootstrap/Overlay';
import type { ComponentWithAsProp } from '../utils/types/bootstrap';

interface TooltipProps extends BaseTooltipProps {
  /** The visual style variant of the `Tooltip`. Use `'light'` for a light-themed tooltip. */
  variant?: 'light';
}

const Tooltip: ComponentWithAsProp<'div', TooltipProps> = React.forwardRef(({
  children,
  variant,
  placement = 'right' as Placement,
  bsPrefix = 'tooltip',
  ...props
}, ref) => (
  <BaseTooltip
    {...props}
    placement={placement}
    bsPrefix={bsPrefix}
    className={classNames({ 'tooltip-light': variant === 'light' }, props.className)}
    ref={ref}
  >
    {children}
  </BaseTooltip>
));

export default Tooltip;
