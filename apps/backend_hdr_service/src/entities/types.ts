// Define a enum for base roles
export enum BaseRole {
  SUPER_ADMIN = 'super_admin',
  SCHOOL_ADMIN = 'school_admin',
  SCHOOL_GUEST = 'school_guest',
  SCHOOL_TEACHER = 'school_teacher',
  SCHOOL_STUDENT = 'school_student',
  SCHOOL_PARENT = 'school_parent',
  SCHOOL_GUARDIAN = 'school_guardian',
  SCHOOL_OTHER = 'school_other',
}

// Define a enum for base permissions
export enum BasePermission {
  READ = 'read',
  WRITE = 'write',
  UPDATE = 'update',
  DELETE = 'delete',
  CREATE = 'create',
  READ_ALL = 'read_all',
  WRITE_ALL = 'write_all',
  UPDATE_ALL = 'update_all',
  DELETE_ALL = 'delete_all',
  CREATE_ALL = 'create_all',
}