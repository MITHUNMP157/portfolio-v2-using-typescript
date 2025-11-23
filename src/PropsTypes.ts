export interface GreetingProps {
  name: string;
  age?: number;
}

export interface HeaderProps {
  name: string;
  role: string;
}

export interface FooterProps {
  name: string;
}

export interface ProfileProps {
  name: string;
  role: string;
  tagline?: string;
}

export interface ContactProps {
  email: string;
  linkedIn: string;
}
