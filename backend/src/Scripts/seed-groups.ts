import { connectDatabase } from "../infrastructure/database/database.js";
import { GroupModel } from "../modules/Group/models/group.models.js";
import { PermissionModel } from "../modules/permission/models/permission.models.js";

async function createGroupIfExists(
  name: string,
  description: string,
  permissionCodes: string[]
) {
  await connectDatabase();

  // Delete existing group if it exists
  await GroupModel.deleteOne({ name });

  const permissions = await PermissionModel.find({
    code: { $in: permissionCodes },
  });

  await GroupModel.create({
    name,
    description,
    permissions: permissions.map((p) => p._id),
  });

  console.log(`${name} created/updated`);
}

async function createGroup(
  name: string,
  description: string,
  permissionCodes: string[],
  replace: boolean = false
) {
  await connectDatabase();
  const exists = await GroupModel.findOne({ name });

  if (exists) {
    console.log(`${name} already exists`);
    if (replace == true) {
      createGroupIfExists(name, description, permissionCodes)
    }
    return;
  }

  const permissions = await PermissionModel.find({
    code: { $in: permissionCodes },
  });

  await GroupModel.create({
    name,
    description,
    permissions: permissions.map((p) => p._id),
  });

  console.log(`${name} created`);
}

async function seedGroups() {
  

  const allPermissions = await PermissionModel.find();

  // Super Admin
  await createGroup(
    "Super Admin",
    "Complete system access",
    allPermissions.map((p) => p.code)
  );

  // HR Manager
  await createGroup(
    "HR Manager",
    "HR management access",
    [
      "employee.view",
      "employee.create",
      "employee.update",
      "employee.delete",
      "employee.assign-group",
      "group.view",
      "permission.view",
    ]
  );

  // HR Executive
  await createGroup(
    "HR Executive",
    "HR executive access",
    [
      "employee.view",
      "employee.create",
      "employee.update",
      "group.view",
    ]
  );

  // Employee
  await createGroup(
    "Employee",
    "Basic employee access",
    [
      "employee.view",
    ]
  );

  console.log("Group seeding completed.");
  process.exit(0);
}

// seedGroups();

await createGroup(
    "HR Manager",
    "HR management access",
    [
      "employee.view",
      "employee.create",
      "employee.update",
      "employee.delete",
      "employee.assign-group",
      "group.view",
      "permission.view",
  ],
    true
  );