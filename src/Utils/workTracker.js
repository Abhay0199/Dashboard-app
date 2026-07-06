// Utility for tracking working hours

export const startLogin = () => {
    const now = new Date();
    const today = now.toDateString();
    const lastLoginDay = localStorage.getItem("loginDay");

    if (lastLoginDay !== today) {
        // ✅ Next day reset
        localStorage.setItem("workingHours", "0");
    }

    localStorage.setItem("loginDay", today);
    localStorage.setItem("loginStart", now.getTime().toString());
};

export const startBreak = () => {
    const start = parseInt(localStorage.getItem("loginStart"), 10);
    const now = Date.now();
    const elapsed = (now - start) / 1000 / 60 / 60; // hours

    const prevHours = parseFloat(localStorage.getItem("workingHours") || "0");
    localStorage.setItem("workingHours", (prevHours + elapsed).toString());

    // ✅ Stop timer
    localStorage.removeItem("loginStart");
};

export const endBreak = () => {
    // ✅ Resume from now
    localStorage.setItem("loginStart", Date.now().toString());
};

export const logout = () => {
    const start = parseInt(localStorage.getItem("loginStart"), 10);
    if (start) {
        const now = Date.now();
        const elapsed = (now - start) / 1000 / 60 / 60;

        const prevHours = parseFloat(localStorage.getItem("workingHours") || "0");
        localStorage.setItem("workingHours", (prevHours + elapsed).toString());
    }

    // ✅ Clear login state
    localStorage.removeItem("loginStart");
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    localStorage.removeItem("companyName");
};

export const getWorkingHours = () => {
    let total = parseFloat(localStorage.getItem("workingHours") || "0");

    const start = parseInt(localStorage.getItem("loginStart"), 10);
    if (start) {
        const now = Date.now();
        const elapsed = (now - start) / 1000 / 60 / 60;
        total += elapsed;
    }

    return total.toFixed(2); // show 2 decimal places
};