const toastDetails = {
  success: {
    icon: "fa-circle-check",
    title: "Thành công",
    text: "Dữ liệu đã lưu thành công.",
  },
  error: {
    icon: "fa-circle-xmark",
    title: "Lỗi",
    text: "Không thể kết nối máy chủ.",
  },
  warning: {
    icon: "fa-triangle-exclamation",
    title: "Cảnh báo",
    text: "Phiên đăng nhập sắp hết hạn.",
  },
  info: {
    icon: "fa-circle-info",
    title: "Thông tin",
    text: "Hệ thống bảo trì lúc 23:00.",
  },
};

function showToast(type) {
  const container = document.getElementById("toast-container");
  const { icon, title, text } = toastDetails[type]; // Dùng destructuring để code ngắn hơn

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <i class="fa-solid ${icon} toast-icon"></i>
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      <div class="toast-msg">${text}</div>
    </div>
    <button class="toast-close"><i class="fa-solid fa-xmark"></i></button>
    <div class="toast-progress"></div>
  `;

  container.appendChild(toast);

  const removeToast = () => {
    toast.classList.add("hiding");
    setTimeout(() => toast.remove(), 400);
  };

  toast.querySelector(".toast-close").onclick = removeToast;

  setTimeout(removeToast, 2000);
}
