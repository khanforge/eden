import { GroupModel } from "../models/group.models.js";
import { createGroupData } from "../dto/create-group.dto.js";
import { updateGroupDto } from "../dto/update-group.dto.js";
import { Types } from "mongoose";

export class GroupRepository {
  async create(data: createGroupData) {
    return GroupModel.create(data);
  }

  async findById(id: string) {
    return GroupModel.findOne({
      _id: id,
      isActive: true,
    }).populate("permissions");
  }

  async findByName(companyId: Types.ObjectId, name: string) {
    return GroupModel.findOne({
      companyId: companyId,
      name,
      isActive: true,
    });
  }

  async findAll(companyId: Types.ObjectId) {
    return GroupModel.find({
      companyId: companyId,
      isActive: true,
    }).populate("permissions");
  }

  async update(companyId: Types.ObjectId, name: string, data: updateGroupDto) {
    return GroupModel.findOneAndUpdate(
      {
        companyId: companyId,
        name: name
      },
      data,
      {
        new: true,
        runValidators: true,
      }
    );
  }

  async softDelete(companyId: Types.ObjectId, name: string) {
    return GroupModel.findOneAndUpdate(
      {
        companyId: companyId,
        name: name
      },
      {
        isActive: false,
      },
      {
        new: true,
      }
    );
  }
}