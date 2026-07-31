import { CompanyModel } from "../models/company.models.js"
import { CompanyCreateDto } from "../dto/company-create.dto.js"
import { CompanyUpdateDto } from "../dto/company-update.dto.js";

export class CompanyRepository {
    async create(data: CompanyCreateDto) {
        return CompanyModel.create(data);
    };
    async update(slug: string, data: CompanyUpdateDto){
        return CompanyModel.findOneAndUpdate(
            { slug: slug },
            data,
            {
                new: true,
                runValidators: true
            }
        );
    };
    async findBySlug(slug: string) {
        return CompanyModel.findOne(
            {
                slug: slug
            }
        );
    }
}

