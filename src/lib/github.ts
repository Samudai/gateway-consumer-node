import { Endpoints } from "@octokit/types";
import axios from 'axios';

const serviceGithubApp = `${process.env.SERVICE_PLUGIN}/plugins/githubapp`;
const serviceGithub = `${process.env.SERVICE_PLUGIN}/plugins/github`;

type listIssuesReposResponse = Endpoints["GET /repos/{owner}/{repo}/issues"]["response"];

export const fetchIssues = async (dao_id: string, github_repos: string[]): Promise<listIssuesReposResponse['data']> => {
    try {
        const response = await axios.post(`${serviceGithubApp}/fetchissues`, {
            dao_id,
            github_repos,
        });
        return response.data;
    } catch (err: any) {
        throw new Error(err);
    }
}

export const getMemberIdForAssignees = async (assignees: string[]): Promise<string[]> => {
    try {
        const response = await axios.post(`${serviceGithub}/getmemberids`, {
            assignees,
        });
        return response.data;
    } catch (err: any) {
        throw new Error(err);
    }
}
