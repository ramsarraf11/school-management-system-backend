import { Request, Response, NextFunction } from 'express';

export const authorizeSystemAdmin = (req : Request, res: Response, next:  NextFunction):any => {
  //allow only system admins
  const roleId = req.user?.roleId;

  if(roleId !== 1 ) {
    return res.status(403).json({
      message : 'Access denied. Only System Admins can perform this action.'
    });
  }

  next();
}


export const authorizeSchoolAdmin = (req: Request, res: Response, next: NextFunction): any => {
  const roleId = req.user?.roleId;

  if (roleId !== 1 && roleId !== 2) {
    return res.status(403).json({ message: 'Access denied. Only System Admins or School Admins can perform this action.' });
  }

  next();
};