class SchoolDTO {
    static toResponse(data) {
        return {
            id: data.id,
            name: data.name,
            address: data.address,
            latitude: data.latitude,
            longitude: data.longitude,
            distance: data.distance,
        };
    }
}

export default SchoolDTO;