export interface Comment {
  id: number;

  comment: string;

  createdAt: string;

  user: {
    id: number;
    userName: string;
    email: string;
  };
}