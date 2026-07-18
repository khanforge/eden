import { connectDatabase } from "../infrastructure/database/database.js";
import { PermissionModel } from "../modules/permission/models/permission.models.js";
import { PERMISSIONS } from "./permissions.js";

async function seedPermissions() {
  await connectDatabase();

  for (const permission of PERMISSIONS) {
    const exists = await PermissionModel.findOne({
      code: permission.code,
    });

    if (!exists) {
      await PermissionModel.create(permission);
      console.log(`Created ${permission.code}`);
    } else {
      console.log(`Skipped ${permission.code}`);
    }
  }

  console.log("Permission seeding completed.");
  process.exit(0);
}

seedPermissions();