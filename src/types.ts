export interface Project {
  id: string;
  userId: string;
  name: string;
  audioUrl?: string;
  backgroundUrl?: string;
  createdAt: number;
  updatedAt: number;
}

export type Scene = {
  id: string;
  text: string;
  startTime: number;
  endTime: number;
};
