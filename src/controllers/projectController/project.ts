import axios from 'axios';
import { Request, Response } from 'express';
import { fetchIssues, getMemberIdForAssignees } from '../../lib/github';
import { Project } from './utils/types';

export class ProjectController {
  createProject = async (req: Request, res: Response) => {
    try {
      const project: Project = req.body.project;
      console.log('project', project);
      const result = await axios.post(`${process.env.SERVICE_PROJECT}/project/create`, {
        project: project,
      });
      res.status(201).send({ message: 'Project created successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while creating a project', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  updateProject = async (req: Request, res: Response) => {
    try {
      const project: Project = req.body.project;
      const result = await axios.post(`${process.env.SERVICE_PROJECT}/project/update`, {
        project: project,
      });
      res.status(201).send({ message: 'Project updated successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while updating a project', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getAllProjects = async (req: Request, res: Response) => {
    try {
      const result = await axios.get(`${process.env.SERVICE_PROJECT}/project/getall`);
      res.status(200).send({ message: 'Projects fetched successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while fetching projects', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getProjectById = async (req: Request, res: Response) => {
    try {
      const result = await axios.get(`${process.env.SERVICE_PROJECT}/project/${req.params.projectId}`);
      const projectAccess = await axios.get(
        `${process.env.SERVICE_PROJECT}/access/listbyprojectid/${req.params.projectId}`
      );
      const data = {
        project: result.data,
        projectAccess: projectAccess.data,
      };
      console.log(data);
      res.status(200).send({ message: 'Project fetched successfully', data: data });
    } catch (err: any) {
      console.log(err);
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while fetching project', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getProjectByMember = async (req: Request, res: Response) => {
    try {
      const result = await axios.post(`${process.env.SERVICE_PROJECT}/project/getbymember`, {
        member_id: req.params.memberId,
        dao_id: req.params.daoId,
        roles: req.params.roles,
      });
      res.status(200).send({ message: 'Projects fetched successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while fetching projects', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  getByLinkId = async (req: Request, res: Response) => {
    try {
      const result = await axios.get(`${process.env.SERVICE_PROJECT}/project/bylinkid/${req.params.linkId}`);
      res.status(200).send({ message: 'Projects fetched successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while fetching projects', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  deleteProject = async (req: Request, res: Response) => {
    try {
      const result = await axios.delete(`${process.env.SERVICE_PROJECT}/project/${req.params.projectId}`);
      res.status(200).send({ message: 'Project deleted successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while deleting project', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  listTags = async (req: Request, res: Response) => {
    try {
      const result = await axios.get(`${process.env.SERVICE_PROJECT}/tag/list`);
      res.status(200).send({ message: 'Tags fetched successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while fetching tags', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    }
  };

  createGithubLink = async (req: Request, res: Response) => {
    try {
      const project_id: string = req.body.project_id;
      const github_repos: string[] = req.body.github_repos;
      const updated_by: string = req.body.updated_by;
      const dao_id: string = req.body.dao_id;
      const result = await axios.post(`${process.env.SERVICE_PROJECT}/project/link/github`, {
        project_id,
        github_repos,
        updated_by,
      });
      const issues = await fetchIssues(dao_id, github_repos);

      for (const issue of issues) {
        let assignees: string[] = [];
        if (issue.assignees != undefined && issue.assignees?.length > 0) {
          const users: string[] = issue.assignees.map((assignee: any) => {
            return assignee.login;
          })
          const assigneelist = await getMemberIdForAssignees(users)
          if (assigneelist.length > 0) {
            assignees = assigneelist;
          }
        }

        for (const repo of github_repos) {
          const response = await axios.post(`${process.env.SERVICE_PROJECT}/github/createtask`, {
            repo,
            issue,
            dao_id,
            assignees,
          });
          console.log(response.data);
        }
      }

      res.status(201).send({ message: 'Github link created successfully', data: result.data });
    } catch (err: any) {
      if (err.response) {
        return res
          .status(err.response.status)
          .send({ message: 'Something went wrong while creating github link', error: err.response.data });
      } else {
        return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
      }
    };
  }
}
