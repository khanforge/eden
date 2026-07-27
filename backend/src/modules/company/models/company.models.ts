import {Schema, model} from "mongoose"

const companyAttributes = {
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        immutable: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
    },
    phone: {
        type: String,
        trim: true,
        default: null
    },
    website: {
        type: String,
        trim: true,
        default: null
    },
    logo: {
        type: String,
        default: null
    },
    isActive: {
        type: Boolean,
        default: true
    },
}

const companySchema = new Schema(companyAttributes,{
    timestamps: true
});

export const CompanyModel = model("Company", companySchema);