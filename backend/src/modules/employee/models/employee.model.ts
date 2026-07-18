import { Schema, model } from "mongoose";
import { EmployeeStatus } from "../interfaces/employee.interface.js";

// const departmentSchema = new Schema(
//   {
//     name:{
//       type: String,
//       required: true,
//       unique: true,
//       trim: true
//     },
//     code: {
//       type: String,
//       required: true,
//       unique: true,
//       trim:true
//     },
//     description: {
//       type: String,
//       trim: true
//     },
//     isActive: {
//       type: Boolean,
//       default: true
//     }
//   }
// )
// export const DepartmentModel = model("Department", departmentSchema);

const employeeSchema = new Schema(
  {
    employeeCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      immutable: true
    },

    firstName: {
      type: String,
      required: true,
      trim: true,
    },

    lastName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      select: false
    },

    phone: {
      type: String,
      required: true,
    },

    // departmentId: {
    //   type: Schema.Types.ObjectId,
    //   ref: "Department",
    //   required: true,
    // },

    department: {
      type: String,
    },

    designation: {
      type: String,
      required: true,
    },

    salary: {
      type: Number,
      required: true,
    },

    joiningDate: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: Object.values(EmployeeStatus),
      default: EmployeeStatus.ACTIVE,
    },

    managerId: {
      type: Schema.Types.ObjectId,
      ref: "Employee",
      default: null,
    },

    profileImage: {
      type: String,
      default: null,
    },

    groups: {
      type: [
        {
          type: Schema.Types.ObjectId,
          ref: "Group",
        }
      ],
      default: []
    },

    isActive: {
      type: Boolean,
      default: true,
    },
    lastLogin: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true,
  }
);

export const EmployeeModel = model("Employee", employeeSchema);