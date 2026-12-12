import { Link, type LinkProps } from 'react-router-dom';
import { getHairLinkPath } from '../config/hostedPath';

export default function HairLink({ to, ...props }: LinkProps) {
  return <Link {...props} to={typeof to === 'string' ? getHairLinkPath(to) : to} />;
}
