import { Router } from "express";
import { AsyncHandler } from "../utils/async-handler.js";
import { ApiResponse } from "../utils/api-response.js";
import { STATUS_CODES } from "../utils/app-errors.js";

import SchoolService from "../modules/school/school.service.js";
import SchoolValidator from "../modules/school/school.validator.js";

export const school = () => {
    const router = Router();

    router.post("/addSchool", AsyncHandler(async (req, res) => {
            const validatedData = SchoolValidator.validateAddSchool(req.body);
            const result = await SchoolService.addSchool(validatedData);
            return res.status(STATUS_CODES.OK)
            .json(new ApiResponse(STATUS_CODES.OK, result, "School created successfully"));
        })
    );

    router.get("/listSchools", AsyncHandler(async (req, res) => {
            const validatedQuery = SchoolValidator.validateListSchool(req.query);
            const result = await SchoolService.listSchools(
                validatedQuery.latitude,
                validatedQuery.longitude
            );
            return res.status(STATUS_CODES.OK)
            .json( new ApiResponse(STATUS_CODES.OK, result, "Schools fetched successfully"));
        })
    );


    return router;
};