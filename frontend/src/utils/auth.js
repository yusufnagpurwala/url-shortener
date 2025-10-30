export const isAuthenticated = () => {
     const token = localStorage.getItem("token");
    const currentPath = window.location.pathname;

    if (!token && currentPath !== "/login" && currentPath !== "/signup") {
        window.location.href = "/login";
    }

    return !!token;
}

export const logout = () => {
    localStorage.removeItem('token');
    window.location.href = "/login";
}