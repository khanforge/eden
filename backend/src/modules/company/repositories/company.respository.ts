import { CompanyModel } from "../models/company.models.js"
import { companyCreateDto } from "../dto/company-create.dto.js"
import { companyUpdateDto } from "../dto/company-update.dto.js";

export class CompanyRepository {
    async create(data: companyCreateDto) {
        return CompanyModel.create(data);
    };
    async update(slug: string, data: companyUpdateDto){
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

