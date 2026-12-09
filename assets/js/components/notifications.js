
const notifications = {

    show(message, type = "success") {

        const container = document.getElementById("notifications");

        if (!container) return;

        const notification = document.createElement("div");

        notification.className = `notification ${type}`;
        notification.textContent = message;
        notification.setAttribute("role", "status");

        container.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 3500);

    },

    success(message) {
        this.show(message, "success");
    },

    error(message) {
        this.show(message, "error");
    }

};
