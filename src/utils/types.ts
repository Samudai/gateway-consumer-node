import { CreateBucketCommandOutput, S3Client } from '@aws-sdk/client-s3';

export type AWSInit = {
  s3Client: S3Client;
  data: CreateBucketCommandOutput;
};
