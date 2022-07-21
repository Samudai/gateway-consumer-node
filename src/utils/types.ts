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
  member_id: string | null;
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

export type Opportunity = {
  job_id: string;
  name: string;
  description: string | null;
  dao_id: string;
  guild_id: string;
  task_id: string;
  poc_member_id: string;
  status: string;
  start_date: string;
  end_date: string;
  skills: string[];
  tags: string[];
  job_profile: string[];

  created_at: string;
  updated_at: string;

  bounty_amount: number;
  bounty_currency: string;
};

export type Applicant = {
  applicant_id: string;
  job_id: string;
  member_id: string;
  message: string;
  status: string;

  created_at: string;
  updated_at: string;
};

export type Skill = {
  skill_id: string;
  name: string;
};

export type Tag = {
  tag_id: string;
  name: string;
};

export type JobPofile = {
  profile_id: string;
  profile: string;
};

export type DAO = {
  dao_id: string;
  name: string;
  guild_id: string;
  about: string;
  profile_picture: string;
  contract_address: string;
  wallet_address: string;
  onwer_id: string;
  created_at: string;
  updated_at: string;
};

export type DAOMember = {
  dao_id: string;
  member_id: string;
  discord_user_id: string;
  created_at: string;
  updated_at: string;
};

export type DAORole = {
  dao_id: string;
  role_id: string;
  role: string;
  admin: boolean;
  view_access: boolean;
  discord_role_id: string;
  created_at: string;
  updated_at: string;
};

export type DAOPartner = {
  dao_id: string;
  dao_partner_id: string;
  name: string;
  logo: string;
  website: string;
  email: string;
  phone: string;

  created_at: string;
  updated_at: string;
};

export type DAOSocial = {
  dao_id: string;
  type: string;
  url: string;
  created_at: string;
  updated_at: string;
};

export type DAOPartnerSocial = {
  dao_partner_id: string;
  type: string;
  url: string;
  created_at: string;
  updated_at: string;
};

export type SafeTransactionTemplate = {
  to: string;
  value?: string;
  data?: string;
  operation?: number;
  safeTxGas?: number;
  baseGas?: number;
  gasPrice?: number;
  gasToken?: string;
  refundReceiver?: string;
  nonce: number;
};
