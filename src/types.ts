export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: any;
  color: string;
  path: string;
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  icon: any;
  longDescription: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
  author: string;
}
