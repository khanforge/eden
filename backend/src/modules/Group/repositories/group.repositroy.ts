import { GroupModel } from "../models/group.models.js";
import { createGroupDto } from "../dto/create-group.dto.js";
import { updateGroupDto } from "../dto/update-group.dto.js";

export class GroupRepository {
  async create(data: createGroupDto) {
    return GroupModel.create(data);
  }

  async findById(id: string) {
    return GroupModel.findOne({
      _id: id,
      isActive: true,
    }).populate("permissions");
  }

  async findByName(name: string) {
    return GroupModel.findOne({
      name,
      isActive: true,
    });
  }

  async findAll() {
    return GroupModel.find({
      isActive: true,
    }).populate("permissions");
  }

  async update(id: string, data: updateGroupDto) {
    return GroupModel.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });
  }

  async softDelete(id: string) {
    return GroupModel.findByIdAndUpdate(
      id,
      {
        isActive: false,
      },
      {
        new: true,
      }
    );
  }
}