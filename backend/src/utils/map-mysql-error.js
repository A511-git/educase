import { STATUS_CODES, DatabaseError } from "./app-errors.js";

export const MapMySQLError = (error) => {

    // Duplicate key (UNIQUE constraint)
    if (error?.code === "ER_DUP_ENTRY" || error?.errno === 1062) {
        return new DatabaseError({
            name: "DUPLICATE_KEY",
            statusCode: STATUS_CODES.BAD_REQUEST,
            description: "Duplicate value violates unique constraint",
            cause: error,
            metadata: {
                sqlMessage: error.sqlMessage,
            },
        });
    }

    // Foreign key constraint failure (insert/update)
    if (error?.code === "ER_NO_REFERENCED_ROW_2" || error?.errno === 1452) {
        return new DatabaseError({
            name: "FOREIGN_KEY_CONSTRAINT",
            statusCode: STATUS_CODES.BAD_REQUEST,
            description: "Referenced record does not exist",
            cause: error,
            metadata: {
                sqlMessage: error.sqlMessage,
            },
        });
    }

    // Foreign key restriction on delete/update
    if (error?.code === "ER_ROW_IS_REFERENCED_2" || error?.errno === 1451) {
        return new DatabaseError({
            name: "ROW_REFERENCED",
            statusCode: STATUS_CODES.BAD_REQUEST,
            description: "Cannot delete or update because row is referenced",
            cause: error,
            metadata: {
                sqlMessage: error.sqlMessage,
            },
        });
    }

    // Data too long for column
    if (error?.code === "ER_DATA_TOO_LONG" || error?.errno === 1406) {
        return new DatabaseError({
            name: "DATA_TOO_LONG",
            statusCode: STATUS_CODES.BAD_REQUEST,
            description: "Data too long for column",
            cause: error,
            metadata: {
                sqlMessage: error.sqlMessage,
            },
        });
    }

    // Incorrect value / type mismatch
    if (error?.code === "ER_TRUNCATED_WRONG_VALUE" || error?.errno === 1292) {
        return new DatabaseError({
            name: "INVALID_VALUE",
            statusCode: STATUS_CODES.BAD_REQUEST,
            description: "Invalid value provided for column",
            cause: error,
            metadata: {
                sqlMessage: error.sqlMessage,
            },
        });
    }

    // Deadlock (transaction conflict)
    if (error?.code === "ER_LOCK_DEADLOCK" || error?.errno === 1213) {
        return new DatabaseError({
            name: "WRITE_CONFLICT",
            statusCode: 409,
            description: "Transaction deadlock detected, retry operation",
            cause: error,
        });
    }

    // Lock wait timeout
    if (error?.code === "ER_LOCK_WAIT_TIMEOUT" || error?.errno === 1205) {
        return new DatabaseError({
            name: "LOCK_TIMEOUT",
            statusCode: 409,
            description: "Database lock wait timeout exceeded",
            cause: error,
        });
    }

    // Database connection errors
    if (
        error?.code === "PROTOCOL_CONNECTION_LOST" ||
        error?.code === "ECONNREFUSED" ||
        error?.code === "ETIMEDOUT" ||
        error?.code === "ER_CON_COUNT_ERROR" ||
        error?.code === "ER_CON_HOST_ERROR" ||
        error?.code === "ER_CON_PROTOCOL_ERROR" ||
        error?.code === "ENOTFOUND"
    ) {
        return new DatabaseError({
            name: "DATABASE_UNAVAILABLE",
            statusCode: STATUS_CODES.INTERNAL_ERROR,
            description: "Database temporarily unavailable",
            isOperational: false,
            cause: error,
        });
    }

    return new DatabaseError({
        cause: error,
    });
};