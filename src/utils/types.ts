export type Project = {
  project_id: string;
  title: string;
  description: string | null;
  visibility: string;
  poc_member_id: string;
  github: string | null;
  deadline: string | null;
  created_by: string;
  updated_by: string;
  discord_channel: string | null;
  dao_id: string;
  guild_id: string;
  discord_id: string;
};

export type Task = {
  task_id: string;
  title: string;
  description: string | null;
  status: string;
  project_id: string;
  poc_member_id: string;
  github: string | null;
  tags: string[];
  deadline: string | null;
  created_by: string;
  updated_by: string;
  assignee: string[];
};

export type SubTask = {
  subtask_id: string;
  title: string;
  completed: boolean;
  task_id: string;
};

export type Member = {
  name: string | null;
  phone: string | null;
  email: string;
  about: string | null;
  skills: string[] | null;
  wallet_address: string;
  profile_picture: string | null;
  discord: Discord;
};

export type Discord = {
  id: string;
  username: string;
  avatar: string;
  discriminator: string;
  public_flags: number;
  flags: number;
  banner: string | null;
  banner_color: string | null;
  accent_color: string | null;
  locale: string;
  mfa_enabled: boolean;
  email: string;
  verified: boolean;
};

export type Roles = {
  guild_id: string;
  role_id: string;
  role_name: string;
  admin: boolean;
  view_access: boolean;
};
