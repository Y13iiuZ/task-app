export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'Done' | 'Not Done';
}

export type RootStackParamList = {
  TaskList: undefined;
  TaskDetail: { task: Task };
};
