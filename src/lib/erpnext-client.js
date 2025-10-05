import axios from "axios";

const erpnext = axios.create({
    baseURL: process.env.ERPNEXT_API_URL,
    headers: {
        Authorization: `token ${process.env.ERPNEXT_API_KEY}:${process.env.ERPNEXT_API_SECRET}`,
        "Content-Type": "application/json",
    },
});

// Generic GET
export const getData = async (endpoint, params = {}) => {
    const res = await erpnext.get(endpoint, { params });
    return res.data.data || res.data;
};

// Generic POST
export const postData = async (endpoint, body = {}) => {
    const res = await erpnext.post(endpoint, body);
    return res.data;
};
