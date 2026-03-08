import SchoolRepository from "./school.repository.js";
import SchoolDTO from "./school.dto.js";

class SchoolService {
    async addSchool(data) {
        const schoolId = await SchoolRepository.addSchool(data);
        return {
            id: schoolId
        };
    }

    async listSchools(latitude, longitude) {
        const schools = await SchoolRepository.listSchools(latitude, longitude);
        return schools.map((school) => SchoolDTO.toResponse(school));
    }

}

export default new SchoolService();