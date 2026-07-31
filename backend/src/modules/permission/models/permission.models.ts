import { Schema, model } from "mongoose";

const PermissionSchema = new Schema(
    {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    
    code: {
      type: String,
      required: true,
      trim: true,
      immutable: true
    },
      
    companyId: {
      type: Schema.Types.ObjectId,
      required: true,
    },

    module: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    description: {
      type: String,
      default: null,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
)

PermissionSchema.index(
  {
    code: 1,
    companyId:1
  },
  {
    unique: true
  }
)

export const PermissionModel = model(
    "Permission",
    PermissionSchema
)