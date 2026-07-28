import { CompanyCreateDto } from "../dto/company-create.dto.js";
import {CompanyRepository} from "../repositories/company.respository.js"
import { createUniqueSlug } from "../../../common/utils/helpers.js";
import { CompanyUpdateDto } from "../dto/company-update.dto.js";

export class CompanyService {
    constructor(
        private readonly companyRepo: CompanyRepository
    ) { }
    async create(data: CompanyCreateDto) {
        const slug = await createUniqueSlug(
            data.name, 
            async (slug) => !!(await this.companyRepo.findBySlug(slug))
        )
        return this.companyRepo.create({
            ...data,
            slug
        })
    };
    async update(slug:string, data: CompanyUpdateDto){
        return this.companyRepo.update(slug, data);
    }

}