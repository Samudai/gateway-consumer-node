import { TaskStatus } from './enums';
import { ProjectColumn } from './types';

export const DefaultColumns: ProjectColumn[] = [
    {
        column_id: 1,
        name: TaskStatus.BACKLOG,
    },
    {
        column_id: 2,
        name: TaskStatus.TODO,
    },
    {
        column_id: 3,
        name: TaskStatus.IN_PROGRESS,
    },
    {
        column_id: 4,
        name: TaskStatus.IN_REVIEW,
    },
    {
        column_id: 5,
        name: TaskStatus.DONE,
    },
];
