import axios from 'axios';
import { Project,Task } from '../utils/types';
import { TaskStatus } from '../utils/enums';

const projectService = process.env.SERVICE_PROJECT;

export const createProjectFromNotion = async (database: any, member_id: string, dao_id: string) => {
    try {
        const description = `Imported from Notion - ${database.url}`;
        const project: Project = {
            link_id: dao_id,
            type: 'dao',
            title: database.title[0].plain_text,
            description: description,
            visibility: 'private',
            created_by: member_id,
            project_id: '',
            poc_member_id: '',
            github_repos: [],
            start_date: '',
            end_date: '',
            updated_by: undefined,
            discord_channel: '',
            default: false,
            created_at: '',
            updated_at: ''
        }
        const result = await axios.post(`${projectService}/project/create`, {
            project
        });
        return result.data.project_id;
    } catch (err: any) {
        throw err
    }
}

export const createTaskFromNotion = async (params: any, pages: any) => {
    try {
        const magicNumber = 65536
        let backlogCount = 1.0
        let todoCount = 1.0
        let inProgressCount = 1.0
        let inReviewCount = 1.0
        let doneCount = 1.0
        pages.forEach(async (page: any) => {
            const task: Task = {
                project_id: params.project_id,
                description: `Imported from Notion - ${page.url}`,
                status: 'backlog',
                created_by: params.member_id,
                title: '',
                position: 1.0,
                task_id: '',
                poc_member_id: '',
                github_issue: null,
                tags: [],
                deadline: '',
                updated_by: undefined,
                assignee_member: [],
                assignee_clan: [],
                feedback: ''
            }

            page.properties.forEach((value: any, key: string) => {
                if (value.type === 'title') {
                    if (value.title.length > 0) {
                        task.title = value.title[0].plain_text
                    }
                } else if (value.type === 'select' && value.select) {
                    params.property.forEach((Value: any, Key: string) => {
                        if (key == value.name && value.select.name == Value.name) {
                            task.status = Key
                        }
                    })
                }
            })

            if (task.status == TaskStatus.backlog) {
                task.position = magicNumber * backlogCount
                backlogCount++
            } else if (task.status == TaskStatus.todo) {
                task.position = magicNumber * todoCount
                todoCount++
            } else if (task.status == TaskStatus.inProgress) {
                task.position = magicNumber * inProgressCount
                inProgressCount++
            } else if (task.status == TaskStatus.inReview) {
                task.position = magicNumber * inReviewCount
                inReviewCount++
            } else if (task.status == TaskStatus.done) {
                task.position = magicNumber * doneCount
                doneCount++
            }

            const result = await axios.post(`${projectService}/task/create`, {
                task
            });
        })
    } catch (err: any) {
        throw err
    }
}
