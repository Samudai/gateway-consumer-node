export enum WalletType {
  ETH = 0,
  SOL = 1,
}
export enum TaskStatus {
  backlog = 'backlog',
  todo = 'to-do',
  inProgress = 'in-progress',
  inReview = 'in-review',
  done = 'done',
}

export enum ProfilePicture {
  'Photo',
  'NFT',
}

export enum DAOAcccess {
  VIEW = 'view',
  CREATE_TASK = 'create_task',
  MANAGE_PROJECT = 'manage_project',
  MANAGE_DAO = 'manage_dao',
}

export enum ApplicantType {
  MEMBE = 'member',
  CLAN = 'clan',
}

export enum JobType {
  PROJECT = 'project',
  TASK = 'task',
}

export enum VisbilityType {
  PUBLIC = 'public',
  PRIVATE = 'private',
}

export enum StatusType {
  OPEN = 'open',
  CLOSED = 'closed',
  DRAFT = 'draft',
}

export enum ProviderType {
  'WALLET' = 'WALLET',
  'GNOSIS' = 'GNOSIS',
}

export enum InviteStatus {
  REVOKED = 'revoked',
  PENDING = 'pending',
  ACCEPTED = 'accepted',
  DECLINED = 'declined',
}
