export interface Resource {
  id: number;
  title: string;
  description: string;
  category: string;
  url: string;
  isFavourite?: boolean;
}