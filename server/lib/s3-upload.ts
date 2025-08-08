import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const REGION = process.env.APP_AWS_REGION as string;
const signedUrlExpireSeconds = 60 * 5;

export const getPresignedUrl = (fileName: string, bucket: string) => {
  const s3Client = new S3Client({
    region: REGION,
    credentials: {
      accessKeyId: process.env.APP_AWS_ACCESS_KEY_ID as string,
      secretAccessKey: process.env.APP_AWS_SECRET_ACCESS_KEY as string,
    },
  });

  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: fileName,
    ContentType: "image/*",
  });

  const url = getSignedUrl(s3Client, command, {
    expiresIn: signedUrlExpireSeconds,
  });

  return url;
};
