import { CreateBucketCommandOutput, S3Client } from '@aws-sdk/client-s3';
import { DAOAcccess, InviteStatus, ProviderType, StatusType, VisbilityType } from './enums';

export type Project = {
  project_id: string;
  link_id: string;
  type: string;
  title: string;
  description: string;
  visibility: string;
  poc_member_id: string;
  github_repos: string[];
  start_date: string;
  end_date: string;
  created_by: string;
  updated_by: string | undefined;
  discord_channel: string;
  default: boolean;

  created_at: string;
  updated_at: string;
};

export type Task = {
  task_id: string;
  project_id: string;
  title: string;
  description: string;
  status: string; //TaskStatus enum
  poc_member_id: string;
  github_issue: string | null;
  tags: string[];
  deadline: string;
  created_by: string;
  updated_by: string | undefined;
  assignee_member: string[];
  assignee_clan: string[];
  feedback: string;
  position: number;
};

export type SubTask = {
  subtask_id: string;
  title: string;
  completed: boolean;
  task_id: string;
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
  clan_id: string;
  answers: object;
  status: string;
  application: string;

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

// export type DAOPartner = {
//   dao_id: string;
//   dao_partner_id: string;
//   name: string;
//   logo: string;
//   website: string;
//   email: string;
//   phone: string;

//   created_at: string;
//   updated_at: string;
// };

export type DAOSocial = {
  dao_id: string;
  type: string;
  url: string;
  created_at: string;
  updated_at: string;
};

// export type DAOPartnerSocial = {
//   dao_partner_id: string;
//   type: string;
//   url: string;
//   created_at: string;
//   updated_at: string;
// };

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

export type Member = {
  member_id: string;
  username: string;
  did: string;
  open_for_opportunity: boolean;
  captain: boolean;
  name: string;
  email: string;
  phone: string;
  about: string;
  skills: string[];
  profile_picture: string;
  created_at: string;
  updated_at: string;
};

export type Dashboard = {
  dashboard_id: string;
  dao_id: string;
  dashboard_name: string;
  description: string;
  default: boolean;
  created_at: string;
  updated_at: string;
};

export type DashboardWidget = {
  dashboard_widget_id: number;
  dashboard_id: string;
  widget_id: number;
  active: boolean;
  row: number;
  column: number;
  order: number;
  draggable: boolean;
  popup_id: string;
  created_at: string;
  updated_at: string;
};

export type AWSInit = {
  s3Client: S3Client;
  data: CreateBucketCommandOutput;
};

export type OnBoarding = {
  member_id: string;
  admin: string;
  contributor: string;
  type_of_work: string[];
};

export type MemberSocial = {
  member_id: string;
  type: string;
  url: string;
  created_at: string;
  updated_at: string;
};

export type Payment = {
  id: string;
  payment_id: string;
  sender: string;
  receiver: string;
  dao: string;
  amount: string;
  currency: string;
  task_id: string;
  task_status: string;
  transaction_hash: string;
  initiated_at: string;
  completed_at: string;
  payment_type: string;

  created_at: string;
  updated_at: string;
};

export type ProjectAccess = {
  id: string;
  project_id: string;
  access: string;
  members: string[];
  roles: string[];

  created_at: string;
  updated_at: string;
};

export type Access = {
  id: string;
  dao_id: string;
  access: DAOAcccess;
  members: string[];
  roles: string[];

  created_at: string;
  updated_at: string;
};

export type Clan = {
  clan_id: string;
  name: string;
  visibility: string;
  avatar: string;
  created_by: string;
  created_at: string;
  updated_at: string;
};

export type ClanMember = {
  clan_id: string;
  member_id: string;
  role: string;
};

export type FavouriteDAO = {
  favourite_id: string;
  member_id: string;
  dao_id: string;
};

export type ProjectFile = {
  project_file_id: string;
  project_id: string;
  name: string;
  url: string;
  metadata: string;
  created_at: string;
  updated_at: string;
};

export type TaskFile = {
  task_file_id: string;
  task_id: string;
  name: string;
  url: string;
  metadata: string;
  created_at: string;
  updated_at: string;
};

export type ClanInvite = {
  id: string;
  clan_id: string;
  sender_id: string;
  receiver_id: string;
  inviteCode: string;
  status: string;
  created_at: string;
  updated_at: string;
};

export type MemberFilter = {
  skills: string[];
};

export type JobFilter = {
  skills: string[];
  tags: string[];
  dao_ids: string[];
  payout_amount: Limit;
};

export type Limit = {
  min: number;
  max: number;
};

export type Bounty = {
  bounty_id: string;
  dao_id: string;
  project_id: string;
  title: string;
  description: string;
  payout_amount: number;
  payout_currency: string;
  winner_count: number;
  created_by: string;
  visibility: VisbilityType;
  status: StatusType;

  start_date: string;
  end_date: string;

  req_people_count: number;
  poc_member_id: string;

  created_at: string;
  updated_at: string;
};

export type FilterBounty = {
  dao_ids: string[];
  tags: string[];
  skills: string[];
  payout_amount: Limit;
};

export type Submission = {
  submission_id: string;
  bounty_id: string;
  member_id: string;
  clan_id: string;
  submission: string;
  file: string;
  status: StatusType;
  rank: number;
  feedback: string;

  created_at: string;
  updated_at: string;
};

export type JobFavourtie = {
  favourtie_id: string;
  member_id: string;
  job_id: string;
  created_at: string;
};

export type Token = {
  id: string;
  dao_id: string;
  ticker: string;
  contract_address: string;
  average_time_held: string;
  holders: number;
  created_at: string;
  updated_at: string;
};

export type Tokengating = {
  id: string;
  dao_id: string;
  type: string;
  contract_address: string;
  minimum_value: string;
  chain_id: string;
  created_at: string;
  updated_at: string;
};

export type Provider = {
  id: string;
  dao_id: string;
  provider_type: ProviderType;
  address: string;
  chain_id: string;
  created_by: string;
  created_at: string;
  updated_at: string;
};

export type TaskAssign = {
  task_id: string;
  assignee_member: string[];
  assignee_clan: string[];
  updated_by: string;
  type: string;
};

export type Comment = {
  id: number;
  link_id: string;
  body: string;
  author: string;
  type: string;
  created_at: string;
  updated_at: string;
};

export type Wallet = {
  id: string;
  member_id: string;
  wallet_address: string;
  chain_id: number;
  default: boolean;
};

export type ConnectionRequest = {
  id: string;
  sender_id: string;
  receiver_id: string;
  status: InviteStatus;
  created_at: string;
  updated_at: string;
};

export type Connection = {
  member: Member;
  status: string;
};

export type MemberRole = {
  member_id: string;
  role_id: string;
  dao_id: string;
};

export type NotionTaskParam = {
  member_id: string;
  database_id: string;
  dao_id: string;
  property: string;
  project_id: string;
};

export type DAOInvite = {
  id: string;
  dao_id: string;
  sender_id: string;
  receiver_id: string;
  invite_code: string;
  status: string;
  created_at: string;
  updated_at: string;
};

export type DAOCollaboration = {
  collaboration_id: string;
  applying_member_id: string;
  from_dao_id: string;
  to_dao_id: string;
  status: string;
  title: string;
  department: string;
  description: string;
  requirements: any;
  benefits: string;
  attachment: string;

  replying_member_id: string;
  created_at: string;
  updated_at: string;
};

export type DAODepartment = {
  department_id: string;
  dao_id: string;
  name: string;

  created_at: string;
  updated_at: string;
};
