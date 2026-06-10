


declare namespace Express {
  interface Request {
    files: {
      [key: string]: IUploadedFile | IUploadedFile[];
    };
    user: Partial<IUser>
  }
}

interface IUploadedFile {
  fieldName: string;
  originalFilename: string;
  path: string;
  headers: {
    'content-disposition': string;
    'content-type': string;
  };
  buffer: string;
  size: number;
  name: string;
  type: string;
}

interface IUser {
  _id: string //ObjectId;
  id: string;
  email: string;
  password?: string;
  isEmailVerified: boolean;
}

interface ICharacter {
  name: string;
  gender: "male" | "femail";
  DOB: string | Date;
}