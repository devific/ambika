export interface NavItem {
  label: string;
  href: string;
}

export interface ProductCardProps {
  image: string;
  title?: string;
  price?: string;
  category?: string;
  className?: string;
}

export interface FeatureIconProps {
  icon: React.ComponentType<any>;
  title: string;
  delay?: number;
}