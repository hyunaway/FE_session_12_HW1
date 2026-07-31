import { axiosInstance } from "./axiosInstance";

// TODO: 아래 API 함수들을 완성하세요. (완!)
// 글 작성/수정 요청은 이미지 파일을 포함할 수 있으므로 FormData로 전송합니다.

export const getPosts = async () => {
    const res = await axiosInstance.get("/posts");
    return res.data;
};

export const getPost = async (postId) => {
    const res = await axiosInstance.get(`/posts/${postId}`);
    return res.data;
};

export const createPost = async (formData) => {
    const res = await axiosInstance.post("/posts", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        // Content-Type -> 요청 본문(body)에 담긴 데이터가 어떤 형식인지 서버에게 알려주는 HTTP 헤더
        // 서버가 이 값을 보고 body를 어떻게 파싱할지 결정

        // multipart/form-data -> body가 여러 part로 쪼개져 각자의 타입을 가짐
        // 텍스트 필드도, 이미지 파일도 각각 하나의 part로 넣을 수 있기 때문에
        // 세션 과제 조건과 같이 "글 내용 + 이미지 파일"을 같이 보내야 할 때 사용
    });
    return res.data;
};

export const updatePost = async (postId, formData) => {
    const res = await axiosInstance.patch(`/posts/${postId}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
};

export const deletePost = async (postId) => {
    const res = await axiosInstance.delete(`/posts/${postId}`);
};
