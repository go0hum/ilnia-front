import http from "../http-common";

const sum = (data) => {
    return http.post("/sum", data);
}

export default {
    sum
}