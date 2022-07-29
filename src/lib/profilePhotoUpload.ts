import aws, { S3, CreateBucketCommand, PutObjectCommand } from '@aws-sdk/client-s3';
import { AWSInit } from '../utils/types';
import { v4 as uuidv4 } from 'uuid';

const init = async (): Promise<any> => {
  try {
    const s3Client = new S3({
      endpoint: `https://${process.env.SPACES_ENDPOINT}`,
      region: process.env.SPACES_REGION,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_SCERET_ACCESS_KEY!,
      },
    });
    return s3Client;
  } catch (err: any) {
    console.log(err);
    return err;
  }
};

const checkFileType = (file: any) => {
  const fileTypes = /jpeg|jpg|png/;

  const extensionName = fileTypes.test(file.name.toLowerCase());
  const mimetype = fileTypes.test(file.mimetype);

  if (extensionName && mimetype) {
    return true;
  } else {
    false;
  }
};

export const upload = async (file: any) => {
  const fileId = uuidv4();
  const bucketParams = {
    Bucket: 'samudaicdn',
    Key: fileId + '.' + file.name.split('.')[1],
    Body: file.data,
    ACL: 'public-read',
    ContentType: file.mimetype,
  };

  const fileCheck = checkFileType(file);
  if (fileCheck) {
    const s3Client: aws.S3 = await init();
    const result = await s3Client.send(new PutObjectCommand(bucketParams));
    const url = `https://${bucketParams.Bucket}.${process.env.SPACES_ENDPOINT}/${bucketParams.Key}`;
    return url;
  }
};
// import multer from 'multer';
// import multerS3 from 'multer-s3';
// import { v4 as uuidv4 } from 'uuid';
// require('dotenv').config();

// const s3: aws.S3 = new aws.S3({
//   endpoint: process.env.SPACES_ENDPOINT,
//   credentials: {
//     accessKeyId: process.env.SPACES_ACCESS_KEY_ID!,
//     secretAccessKey: process.env.SPACES_SECRET_ACCESS_KEY!,
//   },
// });

// const checkFileType = (file: any, cb: any) => {
//   const fileTypes = /jpeg|jpg|png/;

//   const extensionName = fileTypes.test(file.orginalname.toLowerCase());
//   const mimetype = fileTypes.test(file.mimetype);

//   if (extensionName && mimetype) {
//     return cb(null, true);
//   } else {
//     cb('Error: Images Only!');
//   }
// };

// export const upload = multer({
//   storage: multerS3({
//     s3: s3,
//     bucket: 'samudaicdn',
//     acl: 'public-read',
//     key: function (request, file, cb) {
//       const name = uuidv4();
//       const filename = file.originalname.split('.');
//       const newFileName = name + '.' + filename[filename.length - 1];
//       file.originalname = newFileName;
//       cb(null, newFileName);
//     },
//   }),
//   limits: { fieldSize: 1000000 },
//   fileFilter: function (req: any, file: any, cb: any) {
//     checkFileType(file, cb);
//   },
// }).array('upload', 1);
