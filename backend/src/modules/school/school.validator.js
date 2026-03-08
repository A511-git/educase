import { ValidationError } from "../../utils/app-errors.js";
import { addSchoolSchema, listSchoolSchema } from "./school.schema.js";

class SchoolValidator {
    validateAddSchool(data) {
        const result = addSchoolSchema.strip().safeParse(data);
        if (!result.success) throw this._formatError(result.error);
        return result.data;
    }

    validateListSchool(query) {
        const result = listSchoolSchema.strip().safeParse({
            latitude: Number(query.latitude),
            longitude: Number(query.longitude)
        });
        if (!result.success) throw this._formatError(result.error);
        return result.data;
    }

    _formatError(zodError) {
        const fieldErrors = {};
        for (const issue of zodError.issues) {
            const field = issue.path?.length
                ? issue.path.join(".")
                : "general";
            if (!fieldErrors[field]) fieldErrors[field] = issue.message;
        }
        return new ValidationError("Invalid data", fieldErrors);
    }
}
export default new SchoolValidator();